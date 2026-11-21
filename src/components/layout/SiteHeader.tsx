"use client";

import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getSiteContent } from "@/content/site";
import type { Locale } from "@/lib/i18n/locales";
import { localizedPath } from "@/lib/i18n/locale-url";
import { LanguageSwitcher } from "@/components/controls/LanguageSwitcher";
import { ThemeControl } from "@/components/controls/ThemeControl";

export function SiteHeader({
  locale,
  projectSlugs,
  resumeAvailable,
}: {
  locale: Locale;
  projectSlugs: string[];
  resumeAvailable: boolean;
}) {
  const copy = getSiteContent(locale);
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const links = [
    ["", copy.nav.home],
    ["/about", copy.nav.about],
    ["/projects", copy.nav.projects],
    ["/contact", copy.nav.contact],
  ];
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        button.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (
        !panel.current?.contains(event.target as Node) &&
        !button.current?.contains(event.target as Node)
      )
        setOpenPath(null);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  function navLinks(className: string) {
    return (
      <nav className={className} aria-label={copy.navigation}>
        {links.map(([path, label]) => {
          const href = localizedPath(locale, path);
          const active = path ? pathname.startsWith(href) : pathname === href;
          return (
            <Link
              key={path}
              href={href}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpenPath(null)}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    );
  }
  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link className="brand" href={`/${locale}`} aria-label="Dang Hoang Huy">
          <span className="monogram" aria-hidden="true">
            h<span>.</span>
          </span>
          <span className="brand-name">
            Dang Hoang Huy
            <span className="brand-caption">
              {locale === "en" ? "Software engineering" : "Kỹ thuật phần mềm"}
            </span>
          </span>
        </Link>
        {navLinks("desktop-nav")}
        <div className="header-controls">
          <div className="appearance-controls">
            <LanguageSwitcher locale={locale} projectSlugs={projectSlugs} />
            <ThemeControl locale={locale} />
          </div>
          <Link className="header-resume" href={`/${locale}/resume`}>
            {locale === "en" ? "Resume" : "CV"}
          </Link>
          <button
            ref={button}
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? copy.menuClose : copy.menuOpen}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            <span className={open ? "menu-line is-open" : "menu-line"} />
            <span className={open ? "menu-line is-open" : "menu-line"} />
          </button>
        </div>
      </div>
      <div
        ref={panel}
        id="mobile-navigation"
        className="mobile-panel"
        hidden={!open}
      >
        <div className="container">
          {navLinks("mobile-nav")}
          {resumeAvailable ? (
            <a
              className="mobile-resume text-link"
              href="/resume.pdf"
              download
              onClick={() => setOpenPath(null)}
            >
              {copy.resume}
            </a>
          ) : (
            <Link href={`/${locale}/resume`} onClick={() => setOpenPath(null)}>
              {copy.resume}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
