import { test, expect } from "@playwright/test";
import { PROJECT_SLUGS } from "../src/lib/content/project-order";

test("public text, accessible names, metadata and project headings use the intended typography", async ({ page }) => {
  test.setTimeout(180_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const names: Record<typeof PROJECT_SLUGS[number], string> = {
    "3hrecorder": "3HRecorder",
    "document-app": "DocumentApp",
    safebite: "SafeBite",
    "vnc-viewer": "VNC Viewer",
    authenticator: "Authenticator",
    "follower-reports": "Follower Reports",
    "smart-farm": "Smart Farm",
    "smart-trash": "Smart Trash",
    "file-storage": "File Storage & Sharing System",
    "news-aggregator": "News Aggregator",
  };
  for (const locale of ["en", "vi"]) {
    for (const path of ["", "/about", "/projects", "/contact", "/resume", "/legal", ...PROJECT_SLUGS.map((slug) => `/projects/${slug}`)]) {
      await page.goto(`/${locale}${path}`);
      const display = await page.evaluate(() => [
        document.title, document.body.innerText,
        ...Array.from(document.querySelectorAll("meta[name='description'], meta[property^='og:'], meta[name^='twitter:']"), (el) => el.getAttribute("content") ?? ""),
        ...Array.from(document.querySelectorAll("[aria-label], [title], img[alt]"), (el) => [el.getAttribute("aria-label"), el.getAttribute("title"), el.getAttribute("alt")].join(" ")),
      ].join("\n"));
      expect(display, `${locale}${path}`).not.toMatch(/[\u2012-\u2015]/u);
      if (path === "") expect(display).not.toContain("FAU");
      if (path.startsWith("/projects/")) {
        const slug = path.split("/").at(-1)! as typeof PROJECT_SLUGS[number];
        const name = locale === "vi" && slug === "file-storage" ? "Hệ thống lưu trữ & chia sẻ tệp" : names[slug];
        await expect(page.locator("h1")).toHaveText(`${name}.`);
        await expect(page.locator(".case-subtitle")).toHaveCount(["news-aggregator", "safebite"].includes(slug) ? 0 : 1);
        for (const width of [1440, 1024, 768, 390, 360]) {
          await page.setViewportSize({ width, height: 900 });
          const geometry = await page.evaluate(() => {
            const heading = document.querySelector("h1")!.getBoundingClientRect();
            const subtitle = document.querySelector(".case-subtitle");
            const brokenWords: string[] = [];
            if (subtitle) {
              const walker = document.createTreeWalker(subtitle, NodeFilter.SHOW_TEXT);
              for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                for (const match of node.textContent!.matchAll(/\S+-\S+/g)) {
                  const range = document.createRange();
                  range.setStart(node, match.index!);
                  range.setEnd(node, match.index! + match[0].length);
                  if (range.getClientRects().length > 1) brokenWords.push(match[0]);
                }
              }
            }
            return { fits: heading.left >= 0 && heading.right <= innerWidth, overflow: document.documentElement.scrollWidth > innerWidth, brokenWords };
          });
          expect(geometry, `${locale}${path} at ${width}`).toEqual({ fits: true, overflow: false, brokenWords: [] });
        }
      }
    }
    await page.goto(`/${locale}/missing-page`);
    expect(await page.title()).not.toMatch(/[\u2012-\u2015]/u);
  }
  const manifest = await page.request.get("/manifest.webmanifest");
  expect((await manifest.json()).name).toBe("Dang Hoang Huy - Software Engineering");
  await page.goto("/unsupported-locale");
  expect(await page.title()).toBe("Page not found - Dang Hoang Huy");
});

test("About and Resume share the verified bilingual professional role and real PDF", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const locale of ["en", "vi"]) {
    let aboutExperience = "";
    for (const route of ["about", "resume"]) {
      await page.goto(`/${locale}/${route}`);
      const section = page.locator(".experience-section");
      await expect(section).toHaveCount(1);
      await expect(section.getByRole("heading", { level: 2 })).toHaveText(locale === "en" ? "Professional Experience" : "Kinh nghiệm làm việc");
      await expect(section.getByRole("heading", { level: 3 })).toHaveText(locale === "en" ? "Mobile Developer Intern" : "Thực tập sinh phát triển ứng dụng di động");
      await expect(section.locator(".experience-company")).toHaveText("FAU");
      await expect(section.locator("time")).toHaveAttribute("datetime", "2025-09");
      await expect(section.locator(".experience-period")).toHaveText(locale === "en" ? "September 2025 - Present" : "Tháng 9/2025 - Hiện tại");
      await expect(section.locator("li")).toHaveCount(3);
      await expect(section).toContainText("BLoC");
      const content = await section.innerText();
      if (route === "about") aboutExperience = content;
      else expect(content).toBe(aboutExperience);
    }
    const download = page.locator('a[download][href="/resume.pdf"]').first();
    await expect(download).toHaveText(locale === "en" ? "Resume" : "CV");
    await expect(page.locator(".header-resume")).toHaveText(locale === "en" ? "Resume" : "CV");
    const pdf = await page.request.get("/resume.pdf");
    expect(pdf.ok()).toBe(true);
    expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  }
});
