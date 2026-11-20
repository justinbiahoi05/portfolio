// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
import { resolveTheme, themeBootstrap } from "./theme";

describe("theme startup", () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
  });
  it("follows the OS by default, before React hydration", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    window.eval(themeBootstrap);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.documentElement.dataset.preference).toBe("system");
  });
  it("honors a saved light override on a dark system", () => {
    localStorage.setItem("dhh-theme", "light");
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    window.eval(themeBootstrap);
    expect(document.documentElement.dataset.theme).toBe("light");
  });
  it("keeps system fallback functional when storage is denied", () => {
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    const spy = vi
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new Error("denied");
      });
    try {
      window.eval(themeBootstrap);
      expect(document.documentElement.dataset.theme).toBe("light");
    } finally {
      spy.mockRestore();
    }
    expect(resolveTheme("dark", false)).toBe("dark");
    expect(resolveTheme("system", true)).toBe("dark");
  });
});
