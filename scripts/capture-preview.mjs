import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

const origin = process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:4321";
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || "msedge",
  headless: true,
});
try {
  await mkdir("docs/previews", { recursive: true });
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const captures = [
    {
      route: "/en",
      file: "home-en-desktop.png",
      width: 1440,
      height: 1000,
      theme: "light",
    },
    {
      route: "/vi",
      file: "home-vi-dark.png",
      width: 1440,
      height: 1000,
      theme: "dark",
    },
    {
      route: "/vi",
      file: "home-vi-mobile.png",
      width: 390,
      height: 844,
      theme: "light",
    },
    {
      route: "/en/projects/3hrecorder",
      file: "case-study-desktop.png",
      width: 1440,
      height: 1000,
      theme: "light",
    },
  ];
  for (const capture of captures) {
    await page.setViewportSize({
      width: capture.width,
      height: capture.height,
    });
    await page.goto(`${origin}${capture.route}`, { waitUntil: "networkidle" });
    await page.locator(".theme-trigger").click();
    await page
      .getByRole("menuitemradio")
      .nth(["system", "light", "dark"].indexOf(capture.theme))
      .click();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: `docs/previews/${capture.file}`,
      fullPage: true,
    });
    console.log(capture.file);
  }
  const social = await page.request.get(`${origin}/vi/opengraph-image`);
  if (!social.ok())
    throw new Error(`Social preview returned ${social.status()}`);
  await writeFile("docs/previews/social-preview-vi.png", await social.body());
  console.log("social-preview-vi.png");
} finally {
  await browser.close();
}
