import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import { getSiteContent } from "@/content/site";
import type { Locale } from "@/lib/i18n/locales";

export function ContactBanner({ locale }: { locale: Locale }) {
  const copy = getSiteContent(locale);
  return (
    <section className="contact-banner">
      <div className="section-label">
        <span>03</span>
        {copy.contactEyebrow}
      </div>
      <div className="contact-banner-content">
        <h2>{copy.contactTitle}</h2>
        <Link className="button button-inverse" href={`/${locale}/contact`}>
          {copy.getInTouch}
        </Link>
      </div>
    </section>
  );
}
