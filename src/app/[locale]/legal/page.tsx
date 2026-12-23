import { getSiteContent } from "@/content/site";
import { requireLocale, type LocaleParams } from "@/lib/portfolio";
import { buildPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { PageIntro } from "@/components/shared/PageIntro";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  return buildPageMetadata(locale, copy.legalTitle, copy.legalIntro, "/legal");
}
export default async function LegalPage({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  return (
    <>
      <PageIntro
        number="05"
        eyebrow={copy.legal}
        title={copy.legalTitle}
        text={copy.legalIntro}
      />
      <div className="legal-content prose">
        <h2>MIT</h2>
        <p>
          <a href="/LICENSE.txt">{copy.mitLabel}</a>
        </p>
        <h2>{copy.fontLabel}</h2>
        <p>{copy.fontCredit}</p>
        <ul>
          <li>
            <a href="/fonts/manrope-OFL.txt">Manrope · SIL OFL 1.1</a>
          </li>
          <li>
            <a href="/fonts/newsreader-OFL.txt">Newsreader · SIL OFL 1.1</a>
          </li>
        </ul>
        <h2> {locale === "vi" ? "Hình ảnh dự án" : "Project images"}</h2>
        <p>{copy.mediaCredit}</p>
        {siteConfig.repositoryPublic && (
          <>
            <h2>{copy.sourceLabel}</h2>
            <p>
              <a href={siteConfig.repository}>{siteConfig.repository}</a>
            </p>
          </>
        )}
      </div>
    </>
  );
}
