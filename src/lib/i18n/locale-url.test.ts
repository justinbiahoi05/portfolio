import { describe, expect, it } from "vitest";
import { localizedPath, switchLocalePath } from "./locale-url";

describe("locale routes", () => {
  it("uses locale prefixes", () => {
    expect(localizedPath("en")).toBe("/en");
    expect(localizedPath("vi", "/about")).toBe("/vi/about");
  });
  it("preserves project slugs and safely handles missing destinations", () => {
    expect(
      switchLocalePath("/en/projects/smart-trash", "vi", ["smart-trash"]),
    ).toBe("/vi/projects/smart-trash");
    expect(switchLocalePath("/vi/contact", "en", [])).toBe("/en/contact");
    expect(switchLocalePath("/en/projects/missing", "vi", [])).toBe("/vi");
    expect(switchLocalePath("/en/services", "vi", [])).toBe("/vi");
  });
});
