import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import { selectTheme } from "./helpers";

for (const locale of ["en", "vi"] as const) {
  for (const theme of ["light", "dark"] as const) {
    for (const width of [390, 768, 1440]) {
      test(`TOEIC education in ${locale}, ${theme}, ${width}px`, async ({ page }, testInfo) => {
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (message) => {
          if (message.type() === "error") errors.push(message.text());
        });
        await page.setViewportSize({ width, height: 1000 });
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto(`/${locale}/about`);
        await selectTheme(page, theme);

        for (const route of ["about", "resume"]) {
          if (route === "resume") await page.goto(`/${locale}/resume`);
          await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
          const education = page.locator(".education-detail");
          const result = education.locator(".toeic-result");
          await education.scrollIntoViewIfNeeded();
          await expect(education).toContainText("3.30 / 4.00");
          await expect(result).toHaveCount(1);
          await expect(result).toContainText(
            locale === "en" ? "TOEIC Listening & Reading" : "TOEIC Nghe & Đọc",
          );
          await expect(result.locator("strong")).toHaveText("795/990");
          await expect(result.locator(".toeic-subscores")).toHaveText(
            locale === "en"
              ? "Listening: 410/495 · Reading: 385/495"
              : "Nghe: 410/495 · Đọc: 385/495",
          );
          await expect(result.locator("time")).toHaveText(
            locale === "en" ? "December 2026" : "Tháng 12/2026",
          );
          await expect(result.locator("time")).toHaveAttribute("datetime", "2026-12-09");
          const geometry = await education.evaluate((element) => {
            const bounds = element.getBoundingClientRect();
            const paragraphs = [...element.querySelectorAll("p, .gpa")];
            const lastBeforeResult = paragraphs.at(-2)!.getBoundingClientRect();
            const resultBounds = element.querySelector(".toeic-result")!.getBoundingClientRect();
            return {
              fits: bounds.left >= 0 && bounds.right <= innerWidth,
              overflow: document.documentElement.scrollWidth > innerWidth,
              overlaps: lastBeforeResult.bottom > resultBounds.top,
            };
          });
          expect(geometry).toEqual({ fits: true, overflow: false, overlaps: false });
          await education.screenshot({ path: testInfo.outputPath(`education-${route}.png`) });
        }
        await page.locator(`.language-switch a[lang="${locale === "en" ? "vi" : "en"}"]`).click();
        await expect(page).toHaveURL(`/${locale === "en" ? "vi" : "en"}/resume`);
        await expect(page.locator(".toeic-result strong")).toHaveText("795/990");
        expect(errors).toEqual([]);
      });
    }
  }
}

test("EN/VI resume links serve the exact updated PDF", async ({ page, request }) => {
  const expected = await readFile("public/resume.pdf");
  const pdf = await request.get("/resume.pdf");
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toMatch(/^application\/pdf\b/);
  expect(await pdf.body()).toEqual(expected);
  for (const locale of ["en", "vi"]) {
    await page.goto(`/${locale}`);
    await expect(page.locator(".header-resume")).toHaveAttribute("href", `/${locale}/resume`);
    const resumeLink = page.locator('.hero-actions a[download][href="/resume.pdf"]');
    await expect(resumeLink).toBeVisible();
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      resumeLink.click(),
    ]);
    expect(await readFile((await download.path())!)).toEqual(expected);
    await page.locator(".header-resume").click();
    await expect(page.locator('.resume-download a[download]')).toHaveAttribute("href", "/resume.pdf");
  }
});
