import { ProjectGallery } from "./ProjectGallery";
import { projectPhotos } from "@/lib/content/gallery";
import { getSiteContent } from "@/content/site";
import type { ProjectEntry } from "@/lib/content/schemas";
import { RichContentRenderer } from "@/components/shared/RichContentRenderer";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectFacts } from "./ProjectFacts";
import { TechnicalHighlights } from "./TechnicalHighlights";
import { ProjectBackLink, ProjectNavigation } from "./ProjectNavigation";

type Props = {
  project: ProjectEntry;
  index: number;
  total: number;
  previous?: ProjectEntry;
  next?: ProjectEntry;
};

export function ProjectCaseStudy({ project, index, total, previous, next }: Props) {
  const photos = projectPhotos(project.slug, project.locale);
  const copy = getSiteContent(project.locale);
  return (
    <article className="project-case-study">
      <ProjectBackLink locale={project.locale} index={index} total={total} />
      <header className="case-intro">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.headingTitle ?? project.title}<span aria-hidden="true">.</span></h1>
        {project.subtitle && (
          <p className="case-subtitle">
            {project.subtitle.split(/(\s+)/).map((word, index) =>
              word.includes("-") ? <span className="keep-word" key={index}>{word}</span> : word,
            )}
          </p>
        )}
        <p className="case-summary">{project.summary}</p>
      </header>
      <ProjectFacts project={project} />
      {photos.length ? (
        <ProjectGallery photos={photos} locale={project.locale} storeUrl={project.slug === "vnc-viewer" ? project.externalUrl : undefined} wide={project.visual === "storage" || project.visual === "news"} />
      ) : (
        <>
          <ProjectVisual kind={project.visual} title={project.shortTitle ?? project.title} locale={project.locale} large />
          <p className="illustration-note">{copy.illustrationNote}</p>
        </>
      )}
      <TechnicalHighlights project={project} />
      <div className="case-body">
        <aside className="case-sidebar" aria-labelledby="stack-title">
          <h2 id="stack-title">{copy.stack}</h2>
          <ul>{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        </aside>
        <div className="prose"><RichContentRenderer source={project.body} /></div>
      </div>
      <ProjectNavigation locale={project.locale} previous={previous} next={next} />
    </article>
  );
}
