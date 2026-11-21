import type { Metadata } from "next";
import { getSiteContent } from "@/content/site";
import type { Locale } from "./i18n/locales";
import { absoluteUrl, siteConfig } from "./site-config";

export function buildPageMetadata(
  locale: Locale,
  title: string,
  description: string,
  path = "",
): Metadata {
  const url = absoluteUrl(`/${locale}${path}`);
  const fullTitle = `${title} - ${siteConfig.name}`;
  const image = absoluteUrl(`/${locale}/opengraph-image`);
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: absoluteUrl(`/en${path}`),
        vi: absoluteUrl(`/vi${path}`),
        "x-default": absoluteUrl(`/en${path}`),
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: locale === "en" ? "en_US" : "vi_VN",
      alternateLocale: [locale === "en" ? "vi_VN" : "en_US"],
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} · ${getSiteContent(locale).identity}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
