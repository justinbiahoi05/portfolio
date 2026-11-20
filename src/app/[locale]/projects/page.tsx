import { getSiteContent } from "@/content/site";
import { getProjects, requireLocale, type LocaleParams } from "@/lib/portfolio";
import { buildPageMetadata } from "@/lib/metadata";
import { PageIntro } from "@/components/shared/PageIntro";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/controls/Reveal";
import { ContactBanner } from "@/components/shared/ContactBanner";

export async function generateMetadata({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  return buildPageMetadata(
    locale,
    copy.nav.projects,
    copy.projectsIntro,
    "/projects",
  );
}
export default async function ProjectsPage({ params }: LocaleParams) {
  const locale = requireLocale((await params).locale);
  const copy = getSiteContent(locale);
  const projects = await getProjects(locale);
  return (
    <>
      <PageIntro
        number="02"
        eyebrow={copy.projectIndex}
        title={copy.projectsTitle}
        text={copy.projectsIntro}
      />
      <div className="projects-index-label">
        <span>{copy.allProjects}</span>
        <span>{String(projects.length).padStart(2, "0")}</span>
      </div>
      <div className="project-grid project-index-grid">
        {projects.length ? (
          projects.map((project, index) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} index={index} headingLevel={2} />
            </Reveal>
          ))
        ) : (
          <p>{copy.projectEmpty}</p>
        )}
      </div>
      <ContactBanner locale={locale} />
    </>
  );
}
