import { MobileShowcase } from "@/components/projects/MobileShowcase";
import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import { getSiteContent } from "@/content/site";
import { getProjects, requireLocale, type LocaleParams } from "@/lib/portfolio";
import { buildPageMetadata } from "@/lib/metadata";
import { hasResume } from "@/lib/resume";
import { ResumeLink } from "@/components/shared/ResumeLink";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/controls/Reveal";
import { ContactBanner } from "@/components/shared/ContactBanner";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  return buildPageMetadata(locale, copy.identity, copy.introduction);
}
export default async function HomePage({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  const [projects, resumeAvailable] = await Promise.all([
    getProjects(locale),
    hasResume(),
  ]);
  return (
    <>
      <section className="hero">
        <div className="hero-topline">
          <p className="eyebrow">{copy.eyebrow}</p>
          <span className="hero-edition">
            DHH / {locale === "en" ? "PORTFOLIO" : "HỒ SƠ"}
          </span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-name">
              Dang Hoang Huy<span>.</span>
            </p>
            <h1>
              {copy.headline}
              <br />
              <em>{copy.headlineEm}</em>
            </h1>
            <p className="hero-description">{copy.introduction}</p>
            <div className="hero-actions">
              <Link
                className="button button-primary"
                href={`/${locale}/projects`}
              >
                {copy.explore}
              </Link>
              <ResumeLink locale={locale} available={resumeAvailable} />
              <Link
                className="hero-contact text-link"
                href={`/${locale}/contact`}
              >
                {copy.getInTouch}
              </Link>
            </div>
          </div>
          <MobileShowcase locale={locale} />
        </div>
        <div className="hero-bottom">
          <span>{copy.identity}</span>
          <span>DUT · {copy.period}</span>
        </div>
      </section>
      <section className="selected-section" aria-labelledby="selected-heading">
        <div className="section-heading">
          <div>
            <p className="section-label">
              <span>01</span>
              {copy.selected}
            </p>
            <h2 id="selected-heading">{copy.selectedIntro}</h2>
          </div>
          <Link className="text-link" href={`/${locale}/projects`}>
            {copy.allProjects} <span className="count">{String(projects.length).padStart(2, "0")}</span>
          </Link>
        </div>
        <div className="project-grid">
          {projects.slice(0, 4).map((project, index) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </section>
      <Reveal>
        <section className="about-preview">
          <p className="section-label">
            <span>02</span>
            {copy.aboutEyebrow}
          </p>
          <div>
            <h2>{copy.aboutTitle}</h2>
            <p>{copy.aboutPreview}</p>
            <Link className="text-link" href={`/${locale}/about`}>
              {copy.aboutLink}
            </Link>
          </div>
          <div className="education-stamp">
            <span>DUT</span>
            <p>{copy.degree}</p>
            <small>
              {copy.period}
              <br />
              {copy.gpa}
            </small>
          </div>
        </section>
      </Reveal>
      <Reveal>
        <ContactBanner locale={locale} />
      </Reveal>
    </>
  );
}
