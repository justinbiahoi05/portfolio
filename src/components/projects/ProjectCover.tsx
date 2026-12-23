import Image from "next/image";
import type { ProjectEntry } from "@/lib/content/schemas";
import { projectPhotos } from "@/lib/content/gallery";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCover({ project }: { project: ProjectEntry }) {
  const photos = projectPhotos(project.slug, project.locale);
  if (!photos.length) {
    return <ProjectVisual kind={project.visual} locale={project.locale} title={project.shortTitle ?? project.title} />;
  }
  const wide = project.visual === "storage" || project.visual === "news";
  const store = project.visual === "remote";
  const frames = wide ? [0]
    : store ? [1, 0, 4]
    : project.visual === "vision" ? [0, 1]
    : project.visual === "media" ? [1, 3, 4]
    : [1, 0, 2];
  return (
    <div className={`project-visual project-cover cover-${project.slug}`} aria-hidden="true">
      {frames.map((index) => (
        <div className={wide ? "cover-window" : store ? "cover-poster" : "cover-phone"} key={photos[index].src}>
          <Image src={photos[index].src} alt="" fill sizes={wide ? "(max-width: 760px) 85vw, 510px" : "(max-width: 760px) 25vw, 156px"} />
        </div>
      ))}
    </div>
  );
}
