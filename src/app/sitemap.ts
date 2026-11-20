import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/portfolio";
import { absoluteUrl } from "@/lib/site-config";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "",
    "/about",
    "/projects",
    "/contact",
    "/resume",
    "/legal",
    ...(await getProjects("en")).map((project) => `/projects/${project.slug}`),
  ];
  return paths.flatMap((path) =>
    (["en", "vi"] as const).map((locale) => ({
      url: absoluteUrl(`/${locale}${path}`),
      alternates: {
        languages: {
          en: absoluteUrl(`/en${path}`),
          vi: absoluteUrl(`/vi${path}`),
          "x-default": absoluteUrl(`/en${path}`),
        },
      },
    })),
  );
}
