"use client";
import { useState } from "react";
import { getSiteContent } from "@/content/site";
import type { Locale } from "@/lib/i18n/locales";
import { siteConfig } from "@/lib/site-config";

export function CopyEmail({ locale }: { locale: Locale }) {
  const copy = getSiteContent(locale);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <div className="copy-email">
      <button
        className="button button-secondary"
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(siteConfig.email);
            setStatus("copied");
          } catch {
            setStatus("failed");
          }
        }}
      >
        {status === "copied" ? copy.copied : copy.copyEmail}
      </button>
      <span
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={status === "failed" ? "copy-feedback" : "sr-only"}
      >
        {status === "copied"
          ? copy.copied
          : status === "failed"
            ? copy.copyFailed
            : ""}
      </span>
    </div>
  );
}
