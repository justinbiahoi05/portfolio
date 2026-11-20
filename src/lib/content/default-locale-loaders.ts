import { createLocalizedContentLoaders } from "./loaders";
import { DEFAULT_LOCALE } from "@/lib/i18n/locales";

// Fresh instances ensure edited files are not cached across independent calls.
export function getAllProjects() {
  return createLocalizedContentLoaders().getAllProjects(DEFAULT_LOCALE);
}
