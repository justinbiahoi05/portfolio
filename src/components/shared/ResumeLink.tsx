import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import { getSiteContent } from "@/content/site";
import type { Locale } from "@/lib/i18n/locales";

export function ResumeLink({
  locale,
  available,
  className = "button button-secondary",
}: {
  locale: Locale;
  available: boolean;
  className?: string;
}) {
  const label = getSiteContent(locale).resume;
  return available ? (
    <a
      href="/resume.pdf"
      download="Dang-Hoang-Huy-Resume.pdf"
      className={className}
    >
      {label}
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <path
          d="M10 3v9m-4-4 4 4 4-4M4 13v4h12v-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    </a>
  ) : (
    <Link href={`/${locale}/resume`} className={className}>
      {label}
    </Link>
  );
}
