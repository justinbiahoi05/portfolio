import Image from "next/image";
import type { Locale } from "@/lib/i18n/locales";
import { PortfolioLink } from "@/components/navigation/NavigationScroll";
import { projectPath } from "@/lib/i18n/locale-url";

const demos = [
  ["document-app", "DocumentApp", "templates"],
  ["safebite", "SafeBite", "intro"],
  ["3hrecorder", "3HRecorder", "photo"],
] as const;

export function MobileShowcase({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  return (
    <aside className="showcase" aria-label={vi ? "Ứng dụng nổi bật" : "App showcase"}>
      <div className="showcase-stage">
        <svg aria-hidden="true" viewBox="0 0 480 400" className="showcase-orbit">
          <ellipse cx="240" cy="200" rx="216" ry="105" transform="rotate(-25 240 200)" />
          <ellipse cx="240" cy="200" rx="216" ry="105" transform="rotate(25 240 200)" />
          <circle cx="240" cy="200" r="184" strokeDasharray="2 8" />
          <circle cx="240" cy="16" r="5" fill="currentColor" />
          <circle cx="240" cy="384" r="5" fill="currentColor" />
        </svg>
        {demos.map(([slug, name, frame]) => (
          <PortfolioLink key={slug} className="showcase-phone" href={projectPath(locale, slug)} aria-label={name}>
            <Image src={`/projects/${slug}/${frame}.png`} alt="" fill sizes="(max-width: 700px) 32vw, 160px" loading="eager" />
          </PortfolioLink>
        ))}
      </div>
      <PortfolioLink href={projectPath(locale, "vnc-viewer")} className="showcase-release">
        <span className="release-dot" aria-hidden="true" />
        <strong>VNC Viewer</strong>
        <span>Google Play · {vi ? "50K+ lượt tải" : "50K+ downloads"}</span>
        <span aria-hidden="true">↗</span>
      </PortfolioLink>
    </aside>
  );
}
