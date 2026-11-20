import { cache } from "react";
import { notFound } from "next/navigation";
import { createLocalizedContentLoaders } from "./content/loaders";
import { selectOrderedProjects } from "./content/selectors";
import { isSupportedLocale, type Locale } from "./i18n/locales";

export type LocaleParams = { params: Promise<{ locale: string }> };
export function requireLocale(value: string): Locale {
  if (!isSupportedLocale(value)) notFound();
  return value;
}
export const getProjects = cache(async (locale: Locale) =>
  selectOrderedProjects(
    await createLocalizedContentLoaders().getAllProjects(locale),
  ),
);
