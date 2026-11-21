import type { Locale } from "./locales";

export function localizedPath(locale: Locale, path = "") {
  return `/${locale}${path === "/" ? "" : path}`;
}

export function projectPath(locale: Locale, slug?: string) {
  return localizedPath(locale, slug ? `/projects/${slug}` : "/projects");
}

// Unknown or retired routes switch to home rather than a broken destination.
export function switchLocalePath(
  pathname: string,
  locale: Locale,
  projectSlugs: readonly string[],
) {
  const rest = pathname.replace(/^\/(en|vi)(?=\/|$)/, "").replace(/\/$/, "");
  if (
    ["", "/about", "/projects", "/contact", "/resume", "/legal"].includes(rest)
  ) {
    return localizedPath(locale, rest);
  }
  const project = /^\/projects\/([a-z0-9-]+)$/.exec(rest);
  return project && projectSlugs.includes(project[1])
    ? localizedPath(locale, rest)
    : localizedPath(locale);
}
