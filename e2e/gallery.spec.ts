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

test("showcase motion, filters and keyboard photo viewer", async ({ page }) => {
  await page.goto("/vi");
  await expect(page.locator(".showcase-phone")).toHaveCount(3);
  await expect(page.locator(".showcase button")).toHaveCount(0);
  await expect(page.locator(".showcase-orbit")).toHaveCSS("animation-iteration-count", "1");
  await expect(page.locator(".showcase-release")).toHaveAttribute("href", "/vi/projects/vnc-viewer");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".showcase-orbit")).toHaveCSS("animation-name", "none");
  await page.goto("/vi/projects");
  await expect(page.locator(".project-card-link").first()).toHaveAttribute("href", "/vi/projects/vnc-viewer");
  const filters = page.getByRole("group", { name: "Lọc theo nền tảng" });
  for (const [name, count] of [["IoT", 2], ["Web & máy tính", 2], ["Flutter & Android", 6]] as const) {
    await filters.getByRole("button", { name }).click();
    await expect(page.locator(".project-card")).toHaveCount(count);
  }
  await page.locator('.project-card-link[href="/vi/projects/document-app"]').click();
  const first = page.locator(".gallery-grid button").first();
  await first.click();
  const viewer = page.getByRole("dialog");
  await expect(viewer).toHaveAccessibleName("Công cụ xử lý tệp");
  await page.keyboard.press("ArrowRight");
  await expect(viewer).toHaveAccessibleName("Thư viện mẫu");
  await expect(viewer.locator("img")).toHaveJSProperty("complete", true);
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(first).toBeFocused();
});


test("VNC Viewer shows official Play Store photos in the gallery", async ({ page }) => {
  await page.goto("/en/projects/vnc-viewer");
  await expect(page.locator(".case-gallery a")).toHaveAttribute("href", "https://play.google.com/store/apps/details?id=org.termuxstudio.vncviewer");
  const frames = page.locator(".gallery-grid button");
  await expect(frames).toHaveCount(6);
  await frames.first().click();
  const image = page.getByRole("dialog").locator("img");
  await expect(image).toHaveAttribute("src", "/projects/vnc-viewer/remote.png");
  await expect(image).toHaveJSProperty("naturalWidth", 720);
});
