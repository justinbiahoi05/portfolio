import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import { getSiteContent } from "@/content/site";
import type { ProjectEntry } from "@/lib/content/schemas";
import type { Locale } from "@/lib/i18n/locales";
import { projectPath } from "@/lib/i18n/locale-url";

export function ProjectBackLink({ locale, index, total }: {
  locale: Locale;
  index: number;
  total: number;
}) {
  return (
    <div className="case-topline">
      <Link className="case-back" href={projectPath(locale)}>
        <span aria-hidden="true">←</span> {getSiteContent(locale).backProjects}
      </Link>
      <span className="case-position">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
    </div>
  );
}

export function ProjectNavigation({ locale, previous, next }: {
  locale: Locale;
  previous?: ProjectEntry;
  next?: ProjectEntry;
}) {
  const copy = getSiteContent(locale);
  return (
    <nav className="project-pagination" aria-label={copy.projectNavigation}>
      {previous && (
        <Link className="project-pagination-previous" href={projectPath(locale, previous.slug)}>
          <span className="pagination-label"><span aria-hidden="true">← </span>{copy.previousProject}</span>
          <span className="pagination-title">{previous.shortTitle ?? previous.title}</span>
        </Link>
      )}
      <Link className="project-pagination-index" href={projectPath(locale)}>{copy.allProjects}</Link>
      {next && (
        <Link className="project-pagination-next" href={projectPath(locale, next.slug)}>
          <span className="pagination-label">{copy.nextProject}<span aria-hidden="true"> →</span></span>
          <span className="pagination-title">{next.shortTitle ?? next.title}</span>
        </Link>
      )}
    </nav>
  );
}
