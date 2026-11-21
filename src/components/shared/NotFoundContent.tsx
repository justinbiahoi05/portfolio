"use client";
import { PortfolioLink as Link } from "@/components/navigation/NavigationScroll";
import { usePathname } from "next/navigation";
import { getSiteContent } from "@/content/site";
import { siteConfig } from "@/lib/site-config";

export function NotFoundContent() {
  const locale = usePathname().split("/")[1] === "vi" ? "vi" : "en";
  const copy = getSiteContent(locale);
  return (
    <section className="not-found">
      <title>{`${copy.notFoundTitle} - ${siteConfig.name}`}</title>
      <meta name="description" content={copy.notFoundText} />
      <span className="not-found-code">404</span>
      <h1>{copy.notFoundTitle}</h1>
      <p>{copy.notFoundText}</p>
      <Link className="button button-primary" href={`/${locale}`}>
        {copy.backHome}
      </Link>
    </section>
  );
}
