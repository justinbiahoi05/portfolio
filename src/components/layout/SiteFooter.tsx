import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import { getSiteContent } from "@/content/site";
import type { Locale } from "@/lib/i18n/locales";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = getSiteContent(locale);
  return (
    <footer className="site-footer container">
      <div className="footer-top">
        <div>
          <Link className="footer-name" href={`/${locale}`}>
            Dang Hoang Huy<span>.</span>
          </Link>
          <p>{copy.footerNote}</p>
        </div>
        <div className="footer-links">
          <Link href={`/${locale}/projects`}>{copy.nav.projects}</Link>
          <Link href={`/${locale}/about`}>{copy.nav.about}</Link>
          <Link href={`/${locale}/contact`}>{copy.nav.contact}</Link>
        </div>
        <div className="footer-contact">
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Dang Hoang Huy. {copy.copyright}
        </span>
        <Link href={`/${locale}/legal`}>{copy.legal}</Link>
        <span>{copy.location}</span>
      </div>
    </footer>
  );
}
