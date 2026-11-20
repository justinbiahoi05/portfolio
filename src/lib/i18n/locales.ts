export const SUPPORTED_LOCALES = ["en", "vi"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export function isSupportedLocale(
  value: string | null | undefined,
): value is Locale {
  return value === "en" || value === "vi";
}
