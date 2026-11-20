import type { ProjectEntry } from "./schemas";

export function selectOrderedProjects(
  entries: ProjectEntry[],
  limit?: number,
): ProjectEntry[] {
  const ordered = [...entries].sort(
    (a, b) =>
      (a.order ?? Number.MAX_SAFE_INTEGER) -
        (b.order ?? Number.MAX_SAFE_INTEGER) || a.slug.localeCompare(b.slug),
  );
  return typeof limit === "number" ? ordered.slice(0, limit) : ordered;
}
