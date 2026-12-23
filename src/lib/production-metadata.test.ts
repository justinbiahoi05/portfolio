import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("official production metadata", () => {
  it.each([
    [undefined, undefined, undefined],
    ["http://localhost:4321", "old-domain.vercel.app", "preview.vercel.app"],
    ["https://unrelated.example/path", undefined, "preview.vercel.app"],
  ])("keeps canonical URLs stable despite deployment environment values (%s)", async (custom, production, preview) => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", custom);
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", production);
    vi.stubEnv("VERCEL_URL", preview);
    vi.resetModules();
    const { siteConfig, absoluteUrl } = await import("./site-config");
    const { buildPageMetadata } = await import("./metadata");
    const origin = "https://danghoanghuy-portfolio.vercel.app";
    expect(siteConfig.url).toBe(origin);
    expect(absoluteUrl("/sitemap.xml")).toBe(`${origin}/sitemap.xml`);
    for (const locale of ["en", "vi"] as const) {
      const path = "/projects/smart-trash";
      const metadata = buildPageMetadata(locale, "Smart Trash", "Project description", path);
      expect(metadata.alternates?.canonical).toBe(`${origin}/${locale}${path}`);
      expect(metadata.alternates?.languages).toEqual({
        en: `${origin}/en${path}`,
        vi: `${origin}/vi${path}`,
        "x-default": `${origin}/en${path}`,
      });
      expect(metadata.openGraph?.url).toBe(`${origin}/${locale}${path}`);
      expect(JSON.stringify(metadata)).not.toMatch(/localhost|127\.0\.0\.1|old-domain|preview\.vercel/);
      expect(JSON.stringify(metadata.openGraph?.images)).toContain(`${origin}/${locale}/opengraph-image`);
      expect(JSON.stringify(metadata.twitter?.images)).toContain(`${origin}/${locale}/opengraph-image`);
    }
    const { default: sitemap } = await import("@/app/sitemap");
    const entries = await sitemap();
    expect(entries).toHaveLength(28);
    for (const entry of entries) {
      expect(new URL(entry.url).origin).toBe(origin);
      for (const url of Object.values(entry.alternates!.languages!))
        expect(new URL(String(url)).origin).toBe(origin);
    }
    const { default: robots } = await import("@/app/robots");
    expect(robots().sitemap).toBe(`${origin}/sitemap.xml`);
  });
});
