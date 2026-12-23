import { describe, expect, it } from "vitest";
import { createLocalizedContentLoaders } from "./loaders";
import { projectFrontmatterSchema } from "./schemas";
import { projectNeighbors, selectOrderedProjects } from "./selectors";
import { PROJECT_SLUGS } from "./project-order";
import { hasResume } from "@/lib/resume";
import { getSiteContent } from "@/content/site";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/metadata";

describe("published portfolio content", () => {
  it("provides ten matching, stable project identifiers in both languages", async () => {
    const loaders = createLocalizedContentLoaders();
    const [en, vi] = await Promise.all([
      loaders.getAllProjects("en"),
      loaders.getAllProjects("vi"),
    ]);
    expect(en).toHaveLength(10);
    expect(vi.map((p) => p.slug).sort()).toEqual(en.map((p) => p.slug).sort());
    expect(selectOrderedProjects(en, 4).map((p) => p.slug)).toEqual([
      "vnc-viewer",
      "3hrecorder",
      "document-app",
      "safebite",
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
  it("publishes confirmed ownership and complete case-study metadata", async () => {
    const loaders = createLocalizedContentLoaders();
    const roles: Record<string, string> = {
      "vnc-viewer": "Software Developer / Contributor",
      "3hrecorder": "Team Lead & Developer",
      "document-app": "Tools & Templates Developer",
      "authenticator": "Flutter UI Developer",
      "follower-reports": "Flutter UI Developer",
      "file-storage": "Sole Software Developer (Team Project)",
      "smart-trash": "Team Lead & AI/Embedded Developer",
      "smart-farm": "Team Lead & AI/Embedded Developer",
      "news-aggregator": "End-to-End Developer",
      safebite: "Team Lead & Sole Software Developer",
    };
    for (const locale of ["en", "vi"] as const) {
      const projects = selectOrderedProjects(await loaders.getAllProjects(locale));
      expect(projects.map((entry) => entry.slug)).toEqual(PROJECT_SLUGS);
      for (const project of projects) {
        expect(project.shortTitle).toBeTruthy();
        expect(project.cardHighlight).toBeTruthy();
        expect(project.role).toBeTruthy();
        expect(project.highlights?.length).toBeGreaterThanOrEqual(2);
        expect(project.highlights?.length).toBeLessThanOrEqual(4);
        if (locale === "en") expect(project.role).toBe(roles[project.slug]);
        expect(project.body).toContain(locale === "en" ? "## My contributions" : "## Đóng góp của tôi");
        expect(JSON.stringify(project)).not.toMatch(/prototype|scope not individually|chưa phân tách|chưa xác nhận phần việc|solo project/i);
        expect(project.result === undefined).toBe(project.slug !== "vnc-viewer");
      }
      expect(projects.find((p) => p.slug === "vnc-viewer")?.externalUrl).toContain("play.google.com");
      expect(projects.find((p) => p.slug === "file-storage")?.body).toMatch(locale === "en" ? /team-based academic project/ : /đồ án nhóm/);
      expect(projects.find((p) => p.slug === "safebite")?.body).toMatch(locale === "en" ? /This was a team project/ : /Đây là dự án nhóm/);
    }
  });
  it("keeps navigation in canonical order without wrapping at either end", async () => {
    const projects = (await createLocalizedContentLoaders().getAllProjects("vi")).reverse();
    for (const [index, slug] of PROJECT_SLUGS.entries()) {
      const neighbors = projectNeighbors(projects, slug);
      expect(neighbors.index).toBe(index);
      expect(neighbors.previous?.slug).toBe(PROJECT_SLUGS[index - 1]);
      expect(neighbors.next?.slug).toBe(PROJECT_SLUGS[index + 1]);
    }
    expect(projectNeighbors(projects, "not-a-project")).toEqual({ index: -1, previous: undefined, next: undefined });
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
