"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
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
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const options = useRef<Array<HTMLButtonElement | null>>([]);
  const initialFocus = useRef(0);
  const menuId = useId();
  const preference = useSyncExternalStore(
    subscribe,
    readPreference,
    () => "system" as const,
  );
  const choices = [
    { value: "system", label: copy.system },
    { value: "light", label: copy.light },
    { value: "dark", label: copy.dark },
  ] as const;
  const selectedLabel = choices.find(
    (choice) => choice.value === preference,
  )!.label;

  function close(restoreFocus = false) {
    setOpen(false);
    if (restoreFocus) trigger.current?.focus({ preventScroll: true });
  }
  function openMenu(
    index = choices.findIndex((choice) => choice.value === preference),
  ) {
    initialFocus.current = index;
    setOpen(true);
  }

  useEffect(() => {
    if (!open) return;
    options.current[initialFocus.current]?.focus({ preventScroll: true });
    const dismiss = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);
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

  function menuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const focused = options.current.findIndex(
      (option) => option === document.activeElement,
    );
    const index = focused < 0 ? 0 : focused;
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const next =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? 2
            : (index + (event.key === "ArrowDown" ? 1 : 2)) % 3;
      options.current[next]?.focus({ preventScroll: true });
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close(true);
    } else if (event.key === "Tab") {
      // Resume normal document tab order from the trigger, without trapping focus.
      close(true);
    }
  }

  return (
    <div className="theme-control" ref={root}>
      <button
        ref={trigger}
        className="theme-trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={`${copy.theme}: ${selectedLabel}`}
        onClick={() => (open ? close() : openMenu())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            openMenu(event.key === "ArrowDown" ? 0 : 2);
          }
          if (event.key === "Escape") close(true);
        }}
      >
        <ThemeIcon preference={preference} />
        <span className="theme-trigger-label">{selectedLabel}</span>
        <svg
          className="theme-chevron"
          data-open={open}
          viewBox="0 0 16 16"
          width="14"
          height="14"
          aria-hidden="true"
        >
          <path
            d="m4 6 4 4 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      </button>
      {open && (
        <div
          className="theme-menu"
          id={menuId}
          role="menu"
          aria-label={copy.theme}
          onKeyDown={menuKeyDown}
        >
          <p className="theme-menu-label" aria-hidden="true">
            {copy.theme}
          </p>
          {choices.map((choice, index) => (
            <button
              key={choice.value}
              ref={(element) => {
                options.current[index] = element;
              }}
              type="button"
              role="menuitemradio"
              aria-checked={preference === choice.value}
              tabIndex={-1}
              onClick={() => {
                applyTheme(choice.value);
                try {
                  localStorage.setItem(THEME_STORAGE_KEY, choice.value);
                } catch {
                  /* The in-tab preference still works. */
                }
                window.dispatchEvent(new Event("portfolio-theme"));
                close(true);
              }}
            >
              <ThemeIcon preference={choice.value} />
              <span>{choice.label}</span>
              <span className="theme-check" aria-hidden="true">
                {preference === choice.value ? "✓" : ""}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ThemeIcon({ preference }: { preference: ThemePreference }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="18"
      height="18"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {preference === "system" ? (
        <>
          <rect x="2.5" y="3" width="15" height="10.5" rx="1.5" />
          <path d="M7 17h6m-3-3.5V17" />
        </>
      ) : preference === "light" ? (
        <>
          <circle cx="10" cy="10" r="3.2" />
          <path d="M10 1.8v1.5m0 13.4v1.5M1.8 10h1.5m13.4 0h1.5M4.2 4.2l1.1 1.1m9.4 9.4 1.1 1.1m0-11.6-1.1 1.1m-9.4 9.4-1.1 1.1" />
        </>
      ) : (
        <path d="M17.2 12.3A7.6 7.6 0 0 1 7.7 2.8a7.6 7.6 0 1 0 9.5 9.5Z" />
      )}
    </svg>
  );
}
