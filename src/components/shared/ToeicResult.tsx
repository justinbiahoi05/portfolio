import { getSiteContent, toeicResult } from "@/content/site";
import type { Locale } from "@/lib/i18n/locales";

export function ToeicResult({ locale }: { locale: Locale }) {
  const copy = getSiteContent(locale).toeic;
  return (
    <p className="toeic-result">
      {copy.name} <strong>{copy.score}</strong>
      <br />
      <span className="toeic-subscores">
        {copy.listening} · {copy.reading}
      </span>
      <br />
      <time dateTime={toeicResult.testDate}>{copy.date}</time>
    </p>
  );
}
