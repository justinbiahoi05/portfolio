import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import { getSiteContent } from "@/content/site";
import { requireLocale, type LocaleParams } from "@/lib/portfolio";
import { buildPageMetadata } from "@/lib/metadata";
import { hasResume } from "@/lib/resume";
import { siteConfig } from "@/lib/site-config";
import { PageIntro } from "@/components/shared/PageIntro";
import { ResumeLink } from "@/components/shared/ResumeLink";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  return buildPageMetadata(
    locale,
    locale === "en" ? "Resume" : "CV",
    copy.resumeIntro,
    "/resume",
  );
}
export default async function ResumePage({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  const available = await hasResume();
  return (
    <>
      <PageIntro
        number="04"
        eyebrow={locale === "en" ? "Resume" : "CV"}
        title={copy.resumeTitle}
        text={copy.resumeIntro}
      />
      <section className="resume-download">
        <div className="resume-document" aria-hidden="true">
          <span>DHH</span>
          <div />
          <div />
          <div />
          <div />
          <div />
        </div>
        <div>
          <h2>Dang Hoang Huy</h2>
          <p>{copy.resumeLanguage}</p>
          {available ? (
            <ResumeLink locale={locale} available />
          ) : (
            <p>
              {copy.resumeUnavailable}{" "}
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </p>
          )}
        </div>
      </section>
      <section className="split-section">
        <h2 className="section-label">{copy.education}</h2>
        <div className="education-detail">
          <h3>{copy.university}</h3>
          <p>{copy.degree}</p>
          <p>
            {copy.period} · {copy.gpa}
          </p>
        </div>
      </section>
      <section className="split-section resume-experience">
        <h2 className="section-label">{copy.resumeExperience}</h2>
        <div className="education-detail">
          <h3>{copy.employer}</h3>
          <span className="muted">{copy.employerPeriod}</span>
          <p>{copy.employerText}</p>
        </div>
      </section>
      <section className="resume-note">
        <p>
          {locale === "en"
            ? "The download is the original supplied CV, preserved in full. Explore the project case studies for additional implementation context and current repository limitations."
            : "Tệp tải xuống là CV gốc được cung cấp, giữ nguyên đầy đủ nội dung. Các bài giới thiệu dự án bổ sung bối cảnh triển khai và giới hạn của repository hiện tại."}
        </p>
        <Link className="text-link" href={`/${locale}/projects`}>
          {copy.explore}
        </Link>
      </section>
    </>
  );
}
