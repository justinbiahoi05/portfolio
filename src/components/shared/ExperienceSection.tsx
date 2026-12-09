import { getSiteContent } from "@/content/site";
import type { Locale } from "@/lib/i18n/locales";

export function ExperienceSection({ locale }: { locale: Locale }) {
  const experience = getSiteContent(locale).experience;
  return (
    <section className="experience-section split-section" aria-labelledby="experience-heading">
      <h2 className="section-label" id="experience-heading">{experience.title}</h2>
      <article className="experience-detail">
        <p className="experience-period">
          <time dateTime="2025-09">{experience.start}</time> - {experience.present}
        </p>
        <h3>{experience.position}</h3>
        <p className="experience-company">{experience.company}</p>
        <p className="muted">{experience.location}</p>
        <p className="experience-summary">{experience.summary}</p>
        <ul>{experience.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>
    </section>
  );
}
