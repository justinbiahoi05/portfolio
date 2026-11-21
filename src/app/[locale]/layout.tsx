import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getSiteContent } from "@/content/site";
import { getProjects, requireLocale, type LocaleParams } from "@/lib/portfolio";
import { sans, editorial } from "@/lib/fonts";
import { siteConfig } from "@/lib/site-config";
import { DocumentThemeScript } from "@/components/controls/DocumentThemeScript";
import { themeBootstrap } from "@/lib/theme";
import { NavigationScroll } from "@/components/navigation/NavigationScroll";
import { hasResume } from "@/lib/resume";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.github }],
  icons: { icon: "/favicon.svg", apple: "/apple-icon" },
  manifest: "/manifest.webmanifest",
};
export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "vi" }];
}
export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const locale = requireLocale((await params).locale);
  const [projects, resumeAvailable] = await Promise.all([
    getProjects(locale),
    hasResume(),
  ]);
  const copy = getSiteContent(locale);
  return (
    <html
      lang={locale}
      className={`${sans.variable} ${editorial.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <DocumentThemeScript>
          <script
            id="portfolio-theme"
            dangerouslySetInnerHTML={{ __html: themeBootstrap }}
          />
        </DocumentThemeScript>
      </head>
      <body>
        <NavigationScroll>
          <a className="skip-link" href="#main-content">
            {copy.skip}
          </a>
          <SiteHeader
            locale={locale}
            projectSlugs={projects.map((project) => project.slug)}
            resumeAvailable={resumeAvailable}
          />
          <main
            id="main-content"
            tabIndex={-1}
            className="container main-content"
          >
            {children}
          </main>
          <SiteFooter locale={locale} />
        </NavigationScroll>
      </body>
    </html>
  );
}
