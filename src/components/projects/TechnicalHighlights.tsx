import type { ProjectEntry } from "@/lib/content/schemas";
import { getSiteContent } from "@/content/site";

export function TechnicalHighlights({ project }: { project: ProjectEntry }) {
  if (!project.highlights?.length) return null;
  return (
    <section className="case-highlights" aria-labelledby="highlights-title">
      <h2 className="section-label" id="highlights-title">{getSiteContent(project.locale).highlights}</h2>
      <ul>
        {project.highlights.map((highlight, index) => (
          <li key={highlight.title}>
            <span className="highlight-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{highlight.title}</h3>
            <p>{highlight.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
