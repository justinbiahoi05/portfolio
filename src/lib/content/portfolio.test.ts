import { describe, expect, it } from "vitest";
import { createLocalizedContentLoaders } from "./loaders";
import { projectFrontmatterSchema } from "./schemas";
import { selectOrderedProjects } from "./selectors";
import { hasResume } from "@/lib/resume";
import { getSiteContent } from "@/content/site";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

describe("published portfolio content", () => {
  it("provides seven matching, stable project identifiers in both languages", async () => {
    const loaders = createLocalizedContentLoaders();
    const [en, vi] = await Promise.all([
      loaders.getAllProjects("en"),
      loaders.getAllProjects("vi"),
    ]);
    expect(en).toHaveLength(7);
    expect(vi.map((p) => p.slug).sort()).toEqual(en.map((p) => p.slug).sort());
    expect(selectOrderedProjects(en, 4).map((p) => p.slug)).toEqual([
      "vnc-viewer",
      "3hrecorder",
      "file-storage",
      "smart-trash",
    ]);
    for (const project of [...en, ...vi]) {
      expect(project.body.length).toBeGreaterThan(600);
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.externalUrl).toMatch(/^https:\/\//);
      expect(`${project.body} ${project.summary}`).not.toMatch(
        /[\u3400-\u9fff]/u,
      );
    }
  });
  it("rejects unsafe slugs and external protocols", () => {
    const content = {
      title: "test",
      summary: "test",
      category: "test",
      slug: "../private",
      externalUrl: "javascript:alert(1)",
    };
    expect(projectFrontmatterSchema.safeParse(content).success).toBe(false);
    expect(
      projectFrontmatterSchema.safeParse({
        ...content,
        slug: "safe",
        externalUrl: "https://github.com/justinbiahoi05",
      }).success,
    ).toBe(true);
  });
  it("keeps localization keys consistent and the exact verified contact identity", () => {
    expect(Object.keys(getSiteContent("en")).sort()).toEqual(
      Object.keys(getSiteContent("vi")).sort(),
    );
    expect(siteConfig.email).toBe("danghoangdanghoang2018@gmail.com");
    expect(JSON.stringify(getSiteContent("vi"))).not.toMatch(
      /[\u3400-\u9fff]/u,
    );
  });
  it("exposes real resume bytes and localized canonical/hreflang metadata", async () => {
    expect(await hasResume()).toBe(true);
    const metadata = buildPageMetadata(
      "vi",
      "Dự án",
      "Mô tả",
      "/projects/smart-trash",
    );
    expect(metadata.alternates?.canonical).toMatch(
      /\/vi\/projects\/smart-trash$/,
    );
    expect(metadata.alternates?.languages?.en).toMatch(
      /\/en\/projects\/smart-trash$/,
    );
    expect(metadata.alternates?.languages?.vi).toMatch(
      /\/vi\/projects\/smart-trash$/,
    );
    expect(metadata.openGraph?.locale).toBe("vi_VN");
  });
});
