"use client";
import { useParams } from "next/navigation";
import { getSiteContent } from "@/content/site";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const copy = getSiteContent(useParams().locale === "vi" ? "vi" : "en");
  return (
    <section className="not-found">
      <h1>{copy.errorTitle}</h1>
      <p>{copy.errorText}</p>
      <button className="button button-primary" onClick={reset}>
        {copy.retry}
      </button>
    </section>
  );
}
