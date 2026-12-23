"use client";

import { Children, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/locales";

function group(slug: string) {
  if (["smart-farm", "smart-trash"].includes(slug)) return "iot";
  if (["file-storage", "news-aggregator"].includes(slug)) return "web";
  return "mobile";
}

export function ProjectFilter({ locale, slugs, children }: {
  locale: Locale; slugs: string[]; children: ReactNode;
}) {
  const [active, setActive] = useState("all");
  const vi = locale === "vi";
  const labels = {
    all: vi ? "Tất cả" : "All",
    mobile: "Flutter & Android",
    web: vi ? "Web & máy tính" : "Web & desktop",
    iot: "IoT",
  };
  const visible = Children.toArray(children).filter((_, index) => active === "all" || group(slugs[index]) === active);
  return (
    <>
      <div className="projects-index-label project-filter">
        <div role="group" aria-label={vi ? "Lọc theo nền tảng" : "Filter by platform"}>
          {Object.entries(labels).map(([value, label]) => (
            <button type="button" key={value} aria-pressed={value === active} onClick={() => setActive(value)}>
              {label}
            </button>
          ))}
        </div>
        <span aria-live="polite">{visible.length} {vi ? "dự án" : "projects"}</span>
      </div>
      <div className="project-grid project-index-grid">{visible}</div>
    </>
  );
}
