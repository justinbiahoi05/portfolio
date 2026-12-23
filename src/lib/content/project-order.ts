// Canonical order shared by both locales, homepage selection and case navigation.
export const PROJECT_SLUGS = [
  "vnc-viewer",
  "3hrecorder",
  "document-app",
  "safebite",
  "authenticator",
  "follower-reports",
  "news-aggregator",
  "file-storage",
  "smart-farm",
  "smart-trash",
] as const;

const positions: ReadonlyMap<string, number> = new Map(
  PROJECT_SLUGS.map((slug, index) => [slug, index]),
);
export function projectPosition(slug: string) {
  return positions.get(slug) ?? Number.MAX_SAFE_INTEGER;
}
