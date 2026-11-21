import type { ProjectEntry } from "./schemas";
import { projectPosition } from "./project-order";

export function selectOrderedProjects(
  entries: ProjectEntry[],
  limit?: number,
): ProjectEntry[] {
  const ordered = [...entries].sort(
    (a, b) =>
      projectPosition(a.slug) - projectPosition(b.slug) ||
      a.slug.localeCompare(b.slug),
  );
  return typeof limit === "number" ? ordered.slice(0, limit) : ordered;
}

export function projectNeighbors(entries: ProjectEntry[], slug: string) {
  const ordered = selectOrderedProjects(entries);
  const index = ordered.findIndex((entry) => entry.slug === slug);
  return {
    index,
    previous: index > 0 ? ordered[index - 1] : undefined,
    next: index >= 0 ? ordered[index + 1] : undefined,
  };
}
