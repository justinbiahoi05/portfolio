import { getSiteContent } from "@/content/site";
import type { ProjectEntry } from "@/lib/content/schemas";

export function ProjectFacts({ project }: { project: ProjectEntry }) {
  const copy = getSiteContent(project.locale);
  return (
    <div className="case-facts">
      <dl>
        <div className="case-role">
          <dt>{copy.role}</dt>
          <dd>{project.role}</dd>
        </div>
        {project.result && (
          <div><dt>{copy.result}</dt><dd>{project.result}</dd></div>
        )}
        {project.year && (
          <div><dt>{copy.year}</dt><dd>{project.year}</dd></div>
        )}
      </dl>
      {project.externalUrl && (
        <a
          className="button button-primary"
          href={project.externalUrl}
          target="_blank"
          rel="noreferrer"
        >
          {project.externalLabel}
        </a>
      )}
    </div>
  );
}
