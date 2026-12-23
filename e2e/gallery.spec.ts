import { expect, test } from "@playwright/test";

test("the animated banner stays inside the viewport throughout its entrance", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/vi");
  const stage = page.locator(".showcase-stage");
  for (const width of [320, 390, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    const widths = await stage.evaluate((element) => {
      const animations = element.getAnimations({ subtree: true });
      if (!animations.length) throw new Error("The showcase should animate once");
      return [0, 100, 400, 1100, 2200, 3800].map((ms) => {
        for (const animation of animations) {
          animation.pause();
          animation.currentTime = ms;
        }
        return document.documentElement.scrollWidth;
      });
    });
    expect(Math.max(...widths)).toBe(width);
  }
});
