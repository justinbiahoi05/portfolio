import { notFound } from "next/navigation";
import { getProjects, requireLocale } from "@/lib/portfolio";
import { buildPageMetadata } from "@/lib/metadata";
import { projectNeighbors } from "@/lib/content/selectors";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = requireLocale(params.locale);
  return (await getProjects(locale)).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale: value, slug } = await params;
  const locale = requireLocale(value);
  const project = (await getProjects(locale)).find((entry) => entry.slug === slug);
  if (!project) notFound();
  return buildPageMetadata(locale, project.title, project.summary, `/projects/${slug}`);
}

export default async function ProjectPage({ params }: Props) {
  const { locale: value, slug } = await params;
  const locale = requireLocale(value);
  const projects = await getProjects(locale);
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  const { index, previous, next } = projectNeighbors(projects, slug);
  return <ProjectCaseStudy project={project} index={index} total={projects.length} previous={previous} next={next} />;
}
