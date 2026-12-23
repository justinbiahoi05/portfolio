import { test, expect } from "@playwright/test";
import { PROJECT_SLUGS } from "../src/lib/content/project-order";

for (const locale of ["en", "vi"] as const) {
  test(`${locale}: all case studies expose roles, highlights and complete navigation`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const [index, slug] of PROJECT_SLUGS.entries()) {
      const response = await page.goto(`/${locale}/projects/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator(".case-back")).toHaveAttribute("href", `/${locale}/projects`);
      await expect(page.locator(".case-back")).toHaveText(locale === "en" ? "← All Projects" : "← Quay lại dự án");
      await expect(page.locator(".case-role dt")).toHaveText(locale === "en" ? "My role" : "Vai trò của tôi");
      await expect(page.locator(".case-role dd")).not.toBeEmpty();
      await expect(page.getByRole("heading", { name: locale === "en" ? "My contributions" : "Đóng góp của tôi", exact: true })).toBeVisible();
      const highlights = await page.locator(".case-highlights li").count();
      expect(highlights).toBeGreaterThanOrEqual(2);
      expect(highlights).toBeLessThanOrEqual(4);
      await expect(page.locator(".case-position")).toHaveText(`${String(index + 1).padStart(2, "0")} / ${String(PROJECT_SLUGS.length).padStart(2, "0")}`);
      const previous = page.locator(".project-pagination-previous");
      const next = page.locator(".project-pagination-next");
      if (index === 0) await expect(previous).toHaveCount(0);
      else await expect(previous).toHaveAttribute("href", `/${locale}/projects/${PROJECT_SLUGS[index - 1]}`);
      if (index === PROJECT_SLUGS.length - 1) await expect(next).toHaveCount(0);
      else await expect(next).toHaveAttribute("href", `/${locale}/projects/${PROJECT_SLUGS[index + 1]}`);
      await expect(page.locator(".project-pagination-index")).toHaveAttribute("href", `/${locale}/projects`);
      expect(await page.locator(".case-facts").innerText()).not.toMatch(/Scope|Status|Prototype|Phạm vi|Trạng thái/);
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", description!);
      if (index < PROJECT_SLUGS.length - 1) {
        await next.click();
        await expect(page).toHaveURL(new RegExp(`/${locale}/projects/${PROJECT_SLUGS[index + 1]}$`));
        await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
        await page.locator(".project-pagination-previous").click();
        await expect(page).toHaveURL(new RegExp(`/${locale}/projects/${slug}$`));
        await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      }
      await page.evaluate(() => window.scrollTo({ top: 350, behavior: "instant" }));
      const y = await page.evaluate(() => scrollY);
      const targetLocale = locale === "en" ? "vi" : "en";
      await page.getByRole("link", { name: targetLocale === "vi" ? "Tiếng Việt" : "English", exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`/${targetLocale}/projects/${slug}$`));
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(y);
      await page.locator(".case-back").focus();
      await expect(page.locator(".case-back")).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(new RegExp(`/${targetLocale}/projects$`));
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    }
    expect(errors).toEqual([]);
  });
}
