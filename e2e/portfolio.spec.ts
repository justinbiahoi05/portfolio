import { test, expect } from "@playwright/test";
import { selectTheme } from "./helpers";

const slugs = [
  "vnc-viewer",
  "3hrecorder",
  "file-storage",
  "smart-trash",
  "smart-farm",
  "news-aggregator",
  "safebite",
];

test("English is the explicit default even for a Vietnamese browser", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ locale: "vi-VN" });
  const page = await context.newPage();
  await page.goto(`${baseURL}/`);
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await context.close();
});

test("all localized pages render cleanly and expose canonical and hreflang links", async ({
  page,
}) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      errors.push(message.text());
  });
  for (const locale of ["en", "vi"]) {
    for (const path of [
      "",
      "/about",
      "/projects",
      "/contact",
      "/resume",
      "/legal",
      ...slugs.map((slug) => `/projects/${slug}`),
    ]) {
      const response = await page.goto(`/${locale}${path}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp(`/${locale}${path}$`),
      );
      await expect(page.locator('link[hreflang="en"]')).toHaveAttribute(
        "href",
        new RegExp(`/en${path}$`),
      );
      await expect(page.locator('link[hreflang="vi"]')).toHaveAttribute(
        "href",
        new RegExp(`/vi${path}$`),
      );
      const text = await page.locator("body").innerText();
      expect(text).not.toMatch(/[\u3400-\u9fff]/u);
      if (path !== "/legal")
        expect(text).not.toMatch(
          /Paperframe|erlich|Your Name|hello@example|your-handle/,
        );
      if (path === "") expect(text).not.toContain("FAU");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  }
  expect(errors).toEqual([]);
});

test("language navigation keeps nested projects and active links", async ({
  page,
}) => {
  await page.goto("/en/projects/3hrecorder");
  await page.getByRole("link", { name: "Tiếng Việt", exact: true }).click();
  await expect(page).toHaveURL(/\/vi\/projects\/3hrecorder$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "vi");
  await expect(page.locator('.desktop-nav a[aria-current="page"]')).toHaveText(
    "Dự án",
  );
  await page.getByRole("link", { name: "English", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/projects\/3hrecorder$/);
});

test("system theme responds to OS, manual choices persist, and reduced motion works", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await selectTheme(page, "light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator(".theme-trigger")).toHaveAccessibleName(
    "Color theme: Light",
  );
  await selectTheme(page, "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await selectTheme(page, "system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});

test("mobile navigation works with Escape, page changes, and narrow Vietnamese layouts", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/vi");
  const menu = page.getByRole("button", { name: "Mở điều hướng" });
  await menu.click();
  await expect(
    page.getByRole("button", { name: "Đóng điều hướng" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page
    .locator(".mobile-nav")
    .getByRole("link", { name: "Dự án", exact: true })
    .click();
  await expect(page).toHaveURL(/\/vi\/projects$/);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  for (const width of [320, 390, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of [
      "/vi",
      "/vi/about",
      "/vi/contact",
      "/vi/projects/file-storage",
    ]) {
      await page.goto(path);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  }
});

test("resume, project actions, contact and copy email expose the correct destinations", async ({
  page,
  context,
  request,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/en/contact");
  await expect(
    page.locator('.contact-email a[href^="mailto:"]').first(),
  ).toHaveAttribute("href", "mailto:danghoangdanghoang2018@gmail.com");
  await page.getByRole("button", { name: "Copy email", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Email copied", exact: true }),
  ).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "danghoangdanghoang2018@gmail.com",
  );
  const pdf = await request.get("/resume.pdf");
  expect(pdf.ok()).toBe(true);
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await page.goto("/en/projects/vnc-viewer");
  await expect(
    page.getByRole("link", { name: "View on Google Play" }),
  ).toHaveAttribute(
    "href",
    "https://play.google.com/store/apps/details?id=org.termuxstudio.vncviewer",
  );
  for (const slug of slugs.slice(1)) {
    await page.goto(`/en/projects/${slug}`);
    await expect(
      page.locator('.case-facts a[href^="https://github.com/"]'),
    ).toHaveCount(1);
  }
});

test("localized not-found pages and generated assets are valid", async ({
  page,
  request,
}) => {
  await page.goto("/vi/does-not-exist");
  await expect(page).toHaveTitle("Không tìm thấy trang này. - Dang Hoang Huy");
  await expect(
    page.getByRole("heading", { name: "Không tìm thấy trang này." }),
  ).toBeVisible();
  await page.goto("/vi/projects/missing-project");
  await expect(page).toHaveTitle("Không tìm thấy trang này. - Dang Hoang Huy");
  await expect(
    page.getByRole("heading", { name: "Không tìm thấy trang này." }),
  ).toBeVisible();
  for (const path of [
    "/favicon.svg",
    "/icon",
    "/apple-icon",
    "/en/opengraph-image",
    "/vi/opengraph-image",
    "/robots.txt",
    "/manifest.webmanifest",
    "/sitemap.xml",
  ]) {
    expect((await request.get(path)).ok(), path).toBe(true);
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const locale of ["en", "vi"])
    for (const slug of slugs)
      expect(sitemap).toContain(`/${locale}/projects/${slug}`);
});
