import type { Page } from "@playwright/test";

export async function selectTheme(
  page: Page,
  theme: "system" | "light" | "dark",
) {
  await page.locator(".theme-trigger").click();
  await page
    .getByRole("menuitemradio")
    .nth(["system", "light", "dark"].indexOf(theme))
    .click();
}
