"use client";

import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import { usePathname } from "next/navigation";
import { getSiteContent } from "@/content/site";
import { switchLocalePath } from "@/lib/i18n/locale-url";
import type { Locale } from "@/lib/i18n/locales";

export function LanguageSwitcher({
  locale,
  projectSlugs,
}: {
  locale: Locale;
  projectSlugs: string[];
}) {
  const pathname = usePathname();
  return (
    <nav
      className="language-switch"
      aria-label={getSiteContent(locale).language}
    >
      {(["en", "vi"] as const).map((language) => (
        <Link
          key={language}
          navigationScroll="preserve"
          href={switchLocalePath(pathname, language, projectSlugs)}
          lang={language}
          hrefLang={language}
          aria-current={locale === language ? "page" : undefined}
          aria-label={language === "en" ? "English" : "Tiếng Việt"}
        >
          {language.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
