import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import { notFound } from "next/navigation";
import { getSiteContent } from "@/content/site";
import { getProjects, requireLocale } from "@/lib/portfolio";
import { buildPageMetadata } from "@/lib/metadata";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { RichContentRenderer } from "@/components/shared/RichContentRenderer";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export async function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const locale = requireLocale(params.locale);
  return (await getProjects(locale)).map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { locale: value, slug } = await params;
  const locale = requireLocale(value);
  const project = (await getProjects(locale)).find(
    (project) => project.slug === slug,
  );
  if (!project) notFound();
  return buildPageMetadata(
    locale,
    project.title,
    project.summary,
    `/projects/${slug}`,
  );
}
export default async function ProjectPage({ params }: Props) {
  const { locale: value, slug } = await params;
  const locale = requireLocale(value);
  const projects = await getProjects(locale);
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const copy = getSiteContent(locale);
  return (
    <>
      <div className="case-topline">
        <Link className="text-link" href={`/${locale}/projects`}>
          {copy.backProjects}
        </Link>
        <span>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>
      <section className="case-intro">
        <p className="eyebrow">{project.category}</p>
        <h1>
          {project.title}
          <span>.</span>
        </h1>
        <p>{project.summary}</p>
      </section>
      <div className="case-facts">
        <div>
          <span>{copy.scope}</span>
          <p>{project.role}</p>
        </div>
        {project.year && (
          <div>
            <span>{copy.year}</span>
            <p>{project.year}</p>
          </div>
        )}
        <div>
          <span>{locale === "en" ? "Status" : "Trạng thái"}</span>
          <p>{project.status}</p>
        </div>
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
      <ProjectVisual
        kind={project.visual}
        title={project.title}
        locale={locale}
        large
      />
      <p className="illustration-note">{copy.illustrationNote}</p>
      <div className="case-body">
        <aside className="case-sidebar">
          <h2>{copy.stack}</h2>
          <ul>
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </aside>
        <div className="prose">
          <RichContentRenderer source={project.body} />
        </div>
      </div>
      <section className="next-project">
        <p className="section-label">{copy.nextProject}</p>
        <Link href={`/${locale}/projects/${next.slug}`}>
          <span>{next.title}</span>
          <span className="next-plus" aria-hidden="true">
            +
          </span>
        </Link>
        <p>{next.category}</p>
      </section>
    </>
  );
}
