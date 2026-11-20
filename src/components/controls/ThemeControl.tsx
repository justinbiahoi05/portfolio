"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getSiteContent } from "@/content/site";
import type { Locale } from "@/lib/i18n/locales";
import {
  isThemePreference,
  resolveTheme,
  THEME_STORAGE_KEY,
  type ThemePreference,
} from "@/lib/theme";

function readPreference(): ThemePreference {
  const value = document.documentElement.dataset.preference ?? null;
  return isThemePreference(value) ? value : "system";
}
function applyTheme(preference: ThemePreference) {
  const resolved = resolveTheme(
    preference,
    window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  document.documentElement.dataset.preference = preference;
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
}
function subscribe(callback: () => void) {
  window.addEventListener("portfolio-theme", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("portfolio-theme", callback);
    window.removeEventListener("storage", callback);
  };
}

export function ThemeControl({ locale }: { locale: Locale }) {
  const copy = getSiteContent(locale);
  const preference = useSyncExternalStore(
    subscribe,
    readPreference,
    () => "system" as const,
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => applyTheme(readPreference());
    const storage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
      applyTheme(isThemePreference(event.newValue) ? event.newValue : "system");
      window.dispatchEvent(new Event("portfolio-theme"));
    };
    update();
    media.addEventListener("change", update);
    window.addEventListener("storage", storage);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("storage", storage);
    };
  }, []);

  return (
    <label className="theme-control">
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" />
        <path d="M10 3a7 7 0 0 1 0 14Z" fill="currentColor" />
      </svg>
      <span className="sr-only">{copy.theme}</span>
      <select
        value={preference}
        onChange={(event) => {
          const value = event.target.value;
          if (!isThemePreference(value)) return;
          applyTheme(value);
          try {
            localStorage.setItem(THEME_STORAGE_KEY, value);
          } catch {
            /* Preference still applies in this tab. */
          }
          window.dispatchEvent(new Event("portfolio-theme"));
        }}
      >
        <option value="system">{copy.system}</option>
        <option value="light">{copy.light}</option>
        <option value="dark">{copy.dark}</option>
      </select>
    </label>
  );
}
