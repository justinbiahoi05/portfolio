import { test, expect } from "@playwright/test";
import { selectTheme } from "./helpers";
import { textIntegrityIssues } from "../src/lib/content/text-integrity";

const slugs = [
  "vnc-viewer",
  "3hrecorder",
  "file-storage",
  "smart-trash",
  "smart-farm",
  "news-aggregator",
  "safebite",
];
const paths = [
  "",
  "/about",
  "/projects",
  "/contact",
  "/resume",
  "/legal",
  ...slugs.map((slug) => `/projects/${slug}`),
];

test("all public routes: both locales, five widths, and three theme preferences", async ({
  page,
}, testInfo) => {
  test.setTimeout(360_000);
  const problems: string[] = [];
  const links = new Set<string>();
  const messages: { type: string; text: string }[] = [];
  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type()))
      messages.push({ type: message.type(), text: message.text() });
  });
  page.on("pageerror", (error) =>
    messages.push({ type: "pageerror", text: error.stack || error.message }),
  );
  let cases = 0;
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  // Load each actual route once, then exercise every live viewport/theme state.
  // Repeatedly reloading 390 dev documents measures compilation/network overhead,
  // not additional responsive behavior; all 390 UI combinations remain asserted.
  for (const locale of ["en", "vi"]) {
    for (const path of paths) {
      const route = `/${locale}${path}`;
      const response = await page.goto(route);
      if (response?.status() !== 200)
        problems.push(`${route}: HTTP ${response?.status()}`);
      for (const width of [1440, 1024, 768, 390, 360]) {
        await page.setViewportSize({ width, height: 900 });
        for (const theme of ["system", "light", "dark"] as const) {
          await selectTheme(page, theme);
          await expect(page.locator("html")).toHaveAttribute("lang", locale);
          await expect(page.locator("html")).toHaveAttribute(
            "data-theme",
            theme === "system" ? "dark" : theme,
          );
          const text = await page.locator("body").innerText();
          if (/[\u2012-\u2015]/u.test(text))
            problems.push(`${width}/${theme}/${route}: long dash in display text`);
          problems.push(
            ...textIntegrityIssues(text).map(
              (issue) => `${width}/${theme}/${route}: ${issue}`,
            ),
          );
          const layout = await page.evaluate(() => {
            const rectangles = [".brand", ".desktop-nav", ".header-controls"]
              .map((selector) => document.querySelector<HTMLElement>(selector))
              .filter(
                (element): element is HTMLElement =>
                  !!element && getComputedStyle(element).display !== "none",
              )
              .map((element) => element.getBoundingClientRect());
            return {
              overflow: document.documentElement.scrollWidth > innerWidth,
              collision: rectangles.some(
                (rect, index) =>
                  index > 0 && rect.left < rectangles[index - 1].right - 1,
              ),
              brokenImages: [...document.images].filter(
                (image) => image.complete && image.naturalWidth === 0,
              ).length,
              links: [
                ...document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]'),
              ].map((link) => link.getAttribute("href")!),
            };
          });
          if (layout.overflow || layout.collision || layout.brokenImages)
            problems.push(
              `${width}/${theme}/${route}: ${JSON.stringify(layout)}`,
            );
          if (width === 1440 && theme === "system")
            layout.links.forEach((link) => links.add(link));
          if (path === "/projects") {
            await expect(page.locator(".project-card")).toHaveCount(7);
            if (locale === "vi") {
              await expect(
                page.locator(".project-stack").first(),
              ).toContainText("Mạng máy tính");
              await expect(page.locator(".project-stack").nth(2)).toContainText(
                "Đa luồng",
              );
            }
          }
          cases++;
        }
      }
    }
    console.log(`Responsive audit ${locale}: ${cases} combinations checked`);
  }
  for (const link of links) {
    const response = await page.request.get(link);
    if (!response.ok())
      problems.push(`Internal link ${link}: ${response.status()}`);
  }
  await testInfo.attach("responsive-audit.json", {
    body: JSON.stringify(
      {
        cases,
        widths: [1440, 1024, 768, 390, 360],
        preferences: ["system", "light", "dark"],
        problems,
        messages,
        internalLinks: [...links],
      },
      null,
      2,
    ),
    contentType: "application/json",
  });
  expect(cases).toBe(390);
  expect(problems).toEqual([]);
  expect(messages).toEqual([]);
});

test("theme menu supports keyboard, dismissal, focus, and stable scroll", async ({
  page,
}) => {
  await page.goto("/vi/projects");
  await page.evaluate(() => window.scrollTo({ top: 700, behavior: "instant" }));
  const y = await page.evaluate(() => scrollY);
  const trigger = page.locator(".theme-trigger");
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("menuitemradio", { name: "Theo hệ thống", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("End");
  await expect(
    page.getByRole("menuitemradio", { name: "Tối", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(trigger).toBeFocused();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => scrollY)).toBe(y);
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(page.getByRole("menu")).toHaveCount(0);
  await trigger.click();
  await page.locator("h1").dispatchEvent("pointerdown");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await trigger.focus();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(page.locator(".header-resume")).toBeFocused();
});

test("email offers Gmail and copy actions with honest clipboard fallback", async ({
  page,
}) => {
  for (const locale of ["en", "vi"]) {
    await page.goto(`/${locale}/contact`);
    const gmail = page.locator(
      '.contact-actions a[href^="https://mail.google.com/"]',
    );
    const url = new URL((await gmail.getAttribute("href"))!);
    expect(url.searchParams.get("to")).toBe("danghoangdanghoang2018@gmail.com");
    expect(url.searchParams.get("view")).toBe("cm");
    expect(url.searchParams.get("fs")).toBe("1");
    await expect(gmail).toHaveAttribute("target", "_blank");
    await expect(
      page.locator('.contact-actions a[href^="mailto:"]'),
    ).toHaveCount(0);
    await expect(page.locator(".contact-actions a")).toHaveCount(1);
    await expect(page.locator(".contact-actions button")).toHaveCount(1);
    // Block the external document: test a real popup click without signing in or sending.
    await page
      .context()
      .route("https://mail.google.com/**", (route) =>
        route.fulfill({
          status: 200,
          body: "Composition destination verified by portfolio test",
        }),
      );
    const popupPromise = page.waitForEvent("popup");
    await gmail.click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    expect(new URL(popup.url()).searchParams.get("to")).toBe(
      "danghoangdanghoang2018@gmail.com",
    );
    await popup.close();
    await page.evaluate(() =>
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: () => Promise.reject(new Error("permission denied")),
        },
      }),
    );
    await page.locator(".copy-email button").click();
    await expect(page.locator('.copy-email [role="status"]')).toContainText(
      locale === "vi" ? "Chưa sao chép được" : "Could not copy",
    );
    await expect(page.locator(".email-display")).toHaveText(
      "danghoangdanghoang2018@gmail.com",
    );
  }
});

test("main page clicks, active reselection, project navigation, history and locale scroll", async ({
  page,
}) => {
  const messages: string[] = [];
  page.on("pageerror", (error) => messages.push(error.message));
  page.on("console", (message) => {
    if (["error", "warning"].includes(message.type()))
      messages.push(`${message.text()} (${message.location().url})`);
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/projects");
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
  const history = await page.evaluate(() => window.history.length);
  await page.locator('.desktop-nav a[href="/en/projects"]').click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  expect(await page.evaluate(() => window.history.length)).toBe(history);
  await page.evaluate(() => window.scrollTo({ top: 650, behavior: "instant" }));
  await page.locator('.desktop-nav a[href="/en/about"]').click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect(page).toHaveURL(/\/en\/projects$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(650);
  await page.goForward();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.evaluate(() => window.scrollTo({ top: 550, behavior: "instant" }));
  await page.getByRole("link", { name: "Tiếng Việt", exact: true }).click();
  await expect(page).toHaveURL(/\/vi\/about$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(550);
  await page.locator('.desktop-nav a[href="/vi/projects"]').click();
  await page.locator(".project-card-link").nth(2).click();
  await expect(page).toHaveURL(/\/vi\/projects\/file-storage$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.locator(".project-pagination-next").click();
  await expect(page).toHaveURL(/\/vi\/projects\/smart-trash$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.locator(".skip-link").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  expect(
    await page
      .locator("#main-content")
      .evaluate((element) => element.getBoundingClientRect().top),
  ).toBeGreaterThanOrEqual(90);
  expect(messages).toEqual([]);
});

test("saved theme is applied on the first styled frame, including before hydration", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.addInitScript(() => {
    localStorage.setItem("dhh-theme", "light");
    const frames: Array<{ theme: string | undefined; background: string }> = [];
    Object.assign(window, { themeFrames: frames });
    const sample = () => {
      const background = getComputedStyle(document.documentElement)
        .getPropertyValue("--bg")
        .trim();
      if (background && document.body)
        frames.push({
          theme: document.documentElement.dataset.theme,
          background,
        });
      if (frames.length < 5) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  await page.goto("/vi");
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (window as unknown as { themeFrames: unknown[] }).themeFrames.length,
      ),
    )
    .toBe(5);
  const frames = await page.evaluate(
    () =>
      (
        window as unknown as {
          themeFrames: Array<{ theme: string; background: string }>;
        }
      ).themeFrames,
  );
  expect(
    frames.every(
      (frame) => frame.theme === "light" && frame.background === "#f6f6f2",
    ),
  ).toBe(true);
  await page.goto("/unsupported-locale");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
