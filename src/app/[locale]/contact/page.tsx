import { getSiteContent } from "@/content/site";
import { requireLocale, type LocaleParams } from "@/lib/portfolio";
import { buildPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { hasResume } from "@/lib/resume";
import { PageIntro } from "@/components/shared/PageIntro";
import { ResumeLink } from "@/components/shared/ResumeLink";
import { CopyEmail } from "@/components/controls/CopyEmail";
import { gmailComposeUrl } from "@/lib/contact";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  return buildPageMetadata(
    locale,
    copy.nav.contact,
    copy.contactIntro,
    "/contact",
  );
}
export default async function ContactPage({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  return (
    <div className="contact-page">
      <PageIntro
        number="03"
        eyebrow={copy.contactEyebrow}
        title={copy.contactTitle}
        text={copy.contactIntro}
      />
      <section className="contact-email">
        <p className="section-label">{copy.emailLabel}</p>
        <a className="email-display" href={`mailto:${siteConfig.email}`}>
          {siteConfig.email}
        </a>
        <div className="contact-actions">
          <a
            className="button button-primary"
            href={gmailComposeUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby="email-compose-help"
          >
            {copy.sendEmail}
            <span className="email-provider" aria-hidden="true">
              Gmail
            </span>
          </a>
          <a
            className="button button-secondary"
            href={`mailto:${siteConfig.email}`}
          >
            {copy.defaultEmail}
          </a>
          <CopyEmail locale={locale} />
        </div>
        <p className="contact-email-hint" id="email-compose-help">
          {copy.emailHint}
        </p>
      </section>
      <div className="contact-details">
        <div>
          <h2>{copy.githubLabel}</h2>
          <a
            className="text-link"
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
          >
            github.com/justinbiahoi05
          </a>
        </div>
        <div>
          <h2>{copy.locationLabel}</h2>
          <p>{copy.location}</p>
        </div>
        <div>
          <h2>{locale === "en" ? "A closer look" : "Thông tin chi tiết"}</h2>
          <ResumeLink
            locale={locale}
            available={await hasResume()}
            className="text-link"
          />
        </div>
      </div>
    </div>
  );
}
