import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { createLocalizedContentLoaders } from "@/lib/content/loaders";
import { getAllProjects as getDefaultLocaleProjects } from "@/lib/content/default-locale-loaders";

const projectFrontmatter = {
  summary: "Fixture summary",
  date: "2026-06-20",
  category: "Notes",
};

const temporaryDirectories: string[] = [];

async function createContentRoot(): Promise<string> {
  const directory = await fs.mkdtemp(
    path.join(os.tmpdir(), "xiao12-top-content-"),
  );

  temporaryDirectories.push(directory);
  await fs.mkdir(path.join(directory, "projects"), { recursive: true });

  return directory;
}

async function writeProjectFixture(
  contentRoot: string,
  fileName: string,
  overrides: Record<string, unknown> = {},
): Promise<void> {
  const frontmatter = {
    title: "Fixture project",
    slug: "shared-project",
    ...projectFrontmatter,
    ...overrides,
  };

  const source = `---
title: ${frontmatter.title}
slug: ${frontmatter.slug}
summary: ${frontmatter.summary}
date: ${frontmatter.date}
category: ${frontmatter.category}
---

Fixture body for ${fileName}
`;

  await fs.writeFile(
    path.join(contentRoot, "projects", fileName),
    source,
    "utf8",
  );
}

async function writeAboutFixture(
  contentRoot: string,
  fileName: string,
  overrides: Record<string, unknown> = {},
): Promise<void> {
  const frontmatter = {
    title: "About fixture",
    summary: "About summary",
    ...overrides,
  };

  const source = `---
title: ${frontmatter.title}
summary: ${frontmatter.summary}
---

About body for ${fileName}
`;

  await fs.writeFile(path.join(contentRoot, fileName), source, "utf8");
}

afterEach(async () => {
  await Promise.all(
    temporaryDirectories
      .splice(0)
      .map((directory) => fs.rm(directory, { recursive: true, force: true })),
  );
});

describe("content loaders", () => {
  it("requires an explicit locale in the core loader API", async () => {
    const contentRoot = await createContentRoot();

    await writeProjectFixture(contentRoot, "project-01.en.mdx");

    const loaders = createLocalizedContentLoaders(contentRoot);

    await expect(
      (loaders.getAllProjects as unknown as () => Promise<unknown>)(),
    ).rejects.toThrow(
      'Locale is required for localized content loader "getAllProjects"',
    );
  });

  it("rejects unsupported locale values at the core API boundary", async () => {
    const contentRoot = await createContentRoot();

    await writeProjectFixture(contentRoot, "project-01.en.mdx");

    const loaders = createLocalizedContentLoaders(contentRoot);

    await expect(
      (
        loaders.getAllProjects as unknown as (
          locale: string,
        ) => Promise<unknown>
      )("fr"),
    ).rejects.toThrow(
      'Unsupported locale "fr" for localized content loader "getAllProjects"',
    );
  });

  it("selects project-01.en.mdx for locale en", async () => {
    const contentRoot = await createContentRoot();

    await writeProjectFixture(contentRoot, "project-01.en.mdx", {
      title: "English project",
    });
    await writeProjectFixture(contentRoot, "project-01.vi.mdx", {
      title: "Vietnamese project",
    });

    const loaders = createLocalizedContentLoaders(contentRoot);
    const projects = await loaders.getAllProjects("en");

    expect(projects).toHaveLength(1);
    expect(projects[0]).toMatchObject({
      title: "English project",
      slug: "shared-project",
      locale: "en",
      translationKey: "project-01",
    });
  });

  it("selects project-01.vi.mdx for locale zh", async () => {
    const contentRoot = await createContentRoot();

    await writeProjectFixture(contentRoot, "project-01.en.mdx", {
      title: "English project",
    });
    await writeProjectFixture(contentRoot, "project-01.vi.mdx", {
      title: "Vietnamese project",
    });

    const loaders = createLocalizedContentLoaders(contentRoot);
    const projects = await loaders.getAllProjects("vi");

    expect(projects).toHaveLength(1);
    expect(projects[0]).toMatchObject({
      title: "Vietnamese project",
      slug: "shared-project",
      locale: "vi",
      translationKey: "project-01",
    });
  });

  it("rejects duplicate default-locale siblings for the same translation key", async () => {
    const contentRoot = await createContentRoot();

    await writeProjectFixture(contentRoot, "project-01.mdx", {
      title: "Default locale project",
    });
    await writeProjectFixture(contentRoot, "project-01.en.mdx", {
      title: "Explicit English project",
    });

    const loaders = createLocalizedContentLoaders(contentRoot);

    await expect(loaders.getAllProjects("en")).rejects.toThrow(
      'Duplicate localized entry for projects translationKey "project-01" and locale "en"',
    );
  });

  it("rejects malformed collection locale suffixes instead of treating them as default locale", async () => {
    for (const suffix of ["zh_CN", "zhHans", "zh"]) {
      const contentRoot = await createContentRoot();

      await writeProjectFixture(contentRoot, `project-01.${suffix}.mdx`);

      const loaders = createLocalizedContentLoaders(contentRoot);

      await expect(loaders.getAllProjects("en")).rejects.toThrow(
        `Unsupported locale suffix "${suffix}" in content file "project-01.${suffix}.mdx"`,
      );
    }
  });

  it("memoizes parsed collection entries per loader instance", async () => {
    const contentRoot = await createContentRoot();

    await writeProjectFixture(contentRoot, "project-01.en.mdx");
    await writeProjectFixture(contentRoot, "project-01.vi.mdx");

    const readFileSpy = vi.spyOn(fs, "readFile");
    const loaders = createLocalizedContentLoaders(contentRoot);

    try {
      await loaders.getAllProjects("en");
      await loaders.getProjectBySlug("shared-project", "vi");

      expect(readFileSpy).toHaveBeenCalledTimes(2);
    } finally {
      readFileSpy.mockRestore();
    }
  });

  it("matches the same slug across locales", async () => {
    const contentRoot = await createContentRoot();

    await writeProjectFixture(contentRoot, "project-01.en.mdx", {
      title: "English project",
    });
    await writeProjectFixture(contentRoot, "project-01.vi.mdx", {
      title: "Vietnamese project",
    });

    const loaders = createLocalizedContentLoaders(contentRoot);
    const englishEntry = await loaders.getProjectBySlug("shared-project", "en");
    const vietnameseEntry = await loaders.getProjectBySlug(
      "shared-project",
      "vi",
    );

    expect(englishEntry).toMatchObject({
      slug: "shared-project",
      locale: "en",
      translationKey: "project-01",
    });
    expect(vietnameseEntry).toMatchObject({
      slug: "shared-project",
      locale: "vi",
      translationKey: "project-01",
    });
  });

  it("throws a useful error when the requested locale file is missing", async () => {
    const contentRoot = await createContentRoot();

    await writeProjectFixture(contentRoot, "project-01.en.mdx", {
      title: "English project",
    });

    const loaders = createLocalizedContentLoaders(contentRoot);

    await expect(
      loaders.getProjectBySlug("shared-project", "vi"),
    ).rejects.toThrow('Missing locale "vi" for projects slug "shared-project"');
  });

  it("throws a clear error when locale siblings drift on slug", async () => {
    const contentRoot = await createContentRoot();

    await writeProjectFixture(contentRoot, "project-01.en.mdx", {
      slug: "shared-project",
    });
    await writeProjectFixture(contentRoot, "project-01.vi.mdx", {
      slug: "different-project",
    });

    const loaders = createLocalizedContentLoaders(contentRoot);

    await expect(loaders.getAllProjects("en")).rejects.toThrow(
      'Slug mismatch for projects translationKey "project-01"',
    );
  });

  it("rejects duplicate slugs within the same locale across translation keys", async () => {
    const contentRoot = await createContentRoot();

    await writeProjectFixture(contentRoot, "project-01.en.mdx", {
      slug: "shared-project",
      title: "Project one",
    });
    await writeProjectFixture(contentRoot, "project-02.en.mdx", {
      slug: "shared-project",
      title: "Project two",
    });

    const loaders = createLocalizedContentLoaders(contentRoot);

    await expect(loaders.getAllProjects("en")).rejects.toThrow(
      'Duplicate slug "shared-project" for projects locale "en"',
    );
  });

  it("rejects unsupported singleton suffixes instead of treating them as english about content", async () => {
    const contentRoot = await createContentRoot();

    await writeAboutFixture(contentRoot, "about.mdx");
    await writeAboutFixture(contentRoot, "about.draft.mdx", {
      title: "Draft about",
    });

    const loaders = createLocalizedContentLoaders(contentRoot);

    await expect(loaders.getAboutEntry("en")).rejects.toThrow(
      'Unsupported singleton content file "about.draft.mdx" for entry "about"',
    );
  });

  it("keeps the legacy zero-arg wrapper defaulting to english content", async () => {
    const projects = await getDefaultLocaleProjects();

    expect(projects.length).toBeGreaterThan(0);
    expect(projects.every((entry) => entry.locale === "en")).toBe(true);
  });

  it("recreates a fresh loader for each legacy zero-arg wrapper call", async () => {
    const readFileSpy = vi.spyOn(fs, "readFile");

    try {
      const baselineReadCount = readFileSpy.mock.calls.length;
      await getDefaultLocaleProjects();
      const firstCallReadCount =
        readFileSpy.mock.calls.length - baselineReadCount;
      await getDefaultLocaleProjects();

      expect(firstCallReadCount).toBeGreaterThan(0);
      expect(readFileSpy.mock.calls.length - baselineReadCount).toBe(
        firstCallReadCount * 2,
      );
    } finally {
      readFileSpy.mockRestore();
    }
  });
});
