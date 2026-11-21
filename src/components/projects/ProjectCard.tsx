import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import type { ProjectEntry } from "@/lib/content/schemas";
import { getSiteContent } from "@/content/site";
import { ProjectVisual } from "./ProjectVisual";
import { projectPath } from "@/lib/i18n/locale-url";

export function ProjectCard({
  project,
  index,
  headingLevel = 3,
}: {
  project: ProjectEntry;
  index: number;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="project-card">
      <Link
        className="project-card-link"
        href={projectPath(project.locale, project.slug)}
      >
        <ProjectVisual
          kind={project.visual}
          locale={project.locale}
          title={project.shortTitle ?? project.title}
        />
        <div className="project-card-meta">
          <span>
            {String(index + 1).padStart(2, "0")} / {project.category}
          </span>
          <span className="project-read">
            {getSiteContent(project.locale).viewProject}
          </span>
        </div>
        <Heading>
          {project.shortTitle ?? project.title}
          <span className="project-mark" aria-hidden="true">
            +
          </span>
        </Heading>
        <p>{project.summary}</p>
        <span className="project-stack">
          {project.stack.slice(0, 4).join(" / ")}
        </span>
        {project.cardHighlight && <span className="project-highlight">{project.cardHighlight}</span>}
      </Link>
    </article>
  );
}
