import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getSiteContent } from "@/content/site";
import { createLocalizedContentLoaders } from "./loaders";
import { textIntegrityIssues } from "./text-integrity";

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object")
    return Object.entries(value)
      .filter(([key]) => !key.toLowerCase().includes("url"))
      .flatMap(([, value]) => strings(value));
  return [];
}

describe("public content encoding", () => {
  it("catches lossy encoding and mojibake while accepting native Vietnamese", () => {
    expect(textIntegrityIssues("M?ng m?y t?nh / ?a lu?ng")).not.toEqual([]);
    expect(
      textIntegrityIssues("Mạng máy tính / Đa luồng / Hệ thống thực tiễn"),
    ).toEqual([]);
    expect(
      textIntegrityIssues("Interested in a project? Get in touch."),
    ).toEqual([]);
    expect(
      textIntegrityIssues("Bad \ufffd / Vi\u00e1\u00bb\u0087t"),
    ).not.toEqual([]);
  });
  it("decodes every project source as strict UTF-8 and audits all rendered fields", async () => {
    const directory = path.join(process.cwd(), "src/content/projects");
    for (const filename of await readdir(directory)) {
      const raw = await readFile(path.join(directory, filename));
      expect(() =>
        new TextDecoder("utf-8", { fatal: true }).decode(raw),
      ).not.toThrow();
    }
    const loaders = createLocalizedContentLoaders();
    for (const locale of ["en", "vi"] as const) {
      const projects = await loaders.getAllProjects(locale);
      for (const text of [
        ...strings(projects),
        ...strings(getSiteContent(locale)),
      ]) {
        expect(textIntegrityIssues(text), text).toEqual([]);
        expect(text, "Display copy uses ASCII hyphens").not.toMatch(/[\u2012-\u2015]/u);
      }
    }
  });
});
