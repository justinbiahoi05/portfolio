import type { ProjectEntry } from "@/lib/content/schemas";
import type { Locale } from "@/lib/i18n/locales";
import { getSiteContent } from "@/content/site";

type Visual = ProjectEntry["visual"];
function Drawing({ kind }: { kind: Visual }) {
  if (kind === "remote")
    return (
      <>
        <circle cx="320" cy="210" r="148" className="art-guide" />
        <circle cx="320" cy="210" r="185" className="art-guide" />
        <rect
          x="145"
          y="100"
          width="278"
          height="185"
          rx="9"
          className="art-surface"
        />
        <path d="M260 285v24m-55 0h110" className="art-line" />
        <path d="M145 130h278" className="art-line" />
        <circle cx="164" cy="115" r="3" fill="currentColor" />
        <circle cx="176" cy="115" r="3" fill="currentColor" />
        <rect
          x="382"
          y="193"
          width="107"
          height="163"
          rx="13"
          className="art-surface"
        />
        <path d="M419 207h33m-25 134h17" className="art-line" />
        <path d="m272 173 62 60-36-2-15 32Z" className="art-accent-fill" />
        <path d="M351 182c67-28 112-6 112 11" className="art-line art-dashed" />
        <circle cx="144" cy="302" r="8" className="art-accent-fill" />
      </>
    );
  if (kind === "media")
    return (
      <>
        <circle cx="320" cy="200" r="119" className="art-surface" />
        <circle cx="320" cy="200" r="93" className="art-guide" />
        <circle cx="320" cy="200" r="65" className="art-line" />
        <path d="m302 168 49 32-49 32Z" className="art-accent-fill" />
        <path d="M111 306h418M320 56v288" className="art-guide" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => (
          <rect
            key={i}
            x={148 + i * 24}
            y={
              306 -
              [18, 35, 12, 47, 26, 17, 44, 58, 30, 48, 20, 34, 12, 28, 16][i] /
                2
            }
            width="8"
            height={
              [18, 35, 12, 47, 26, 17, 44, 58, 30, 48, 20, 34, 12, 28, 16][i]
            }
            rx="4"
            className="art-accent-fill"
          />
        ))}
        <circle cx="480" cy="100" r="10" className="art-accent-fill" />
      </>
    );
  if (kind === "storage")
    return (
      <>
        <path d="M320 61v290M100 210h440" className="art-guide" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${i * 66})`}>
            <path d="m320 87 154 64-154 64-154-64Z" className="art-surface" />
            <path
              d="m166 151 154 64 154-64v25l-154 64-154-64Z"
              className={i === 1 ? "art-accent-fill" : "art-surface"}
            />
            <path d="M320 215v25" className="art-line" />
          </g>
        ))}
        <circle cx="108" cy="210" r="7" className="art-accent-fill" />
        <circle cx="532" cy="210" r="7" className="art-accent-fill" />
      </>
    );
  if (kind === "vision")
    return (
      <>
        <path
          d="M167 145v-42h44m218 0h44v42m0 129v43h-44m-218 0h-44v-43"
          className="art-line"
        />
        <path d="m281 130 76 38v84l-76-38Z" className="art-surface" />
        <path
          d="m357 168 48-26-76-38-48 26m76 38v84l48-26v-84"
          className="art-line"
        />
        <circle cx="255" cy="270" r="41" className="art-accent-fill" />
        <path d="m244 280 20-20m-25 0 25 20" className="art-contrast-line" />
        <path d="M129 210h382" className="art-line art-dashed" />
        <circle cx="473" cy="103" r="6" className="art-accent-fill" />
      </>
    );
  if (kind === "farm")
    return (
      <>
        <circle cx="320" cy="210" r="145" className="art-guide" />
        <path d="M320 330V153m0 107-85-57m85 17 84-57" className="art-line" />
        <path
          d="M320 222c-66 0-100-46-83-87 54 2 87 33 83 87Z"
          className="art-surface"
        />
        <path
          d="M320 192c-4-54 20-91 65-99 25 43-4 94-65 99Z"
          className="art-accent-fill"
        />
        <path
          d="M320 278c53 0 88-31 84-77-50-2-87 31-84 77Z"
          className="art-surface"
        />
        <path d="M223 331h194m-128-18v36m62-36v36" className="art-line" />
        <circle cx="154" cy="210" r="7" className="art-accent-fill" />
        <circle cx="485" cy="210" r="7" className="art-accent-fill" />
      </>
    );
  if (kind === "news")
    return (
      <>
        <rect
          x="220"
          y="75"
          width="231"
          height="270"
          rx="3"
          className="art-surface"
          transform="rotate(8 335 210)"
        />
        <rect
          x="184"
          y="75"
          width="231"
          height="270"
          rx="3"
          className="art-surface"
          transform="rotate(-5 300 210)"
        />
        <rect
          x="214"
          y="106"
          width="166"
          height="45"
          className="art-accent-fill"
        />
        {[178, 195, 212, 248, 265, 282, 299].map((y) => (
          <path
            key={y}
            d={`M214 ${y}h${y === 212 ? 120 : 166}`}
            className="art-line"
          />
        ))}
        <circle cx="478" cy="123" r="10" className="art-accent-fill" />
      </>
    );
  return (
    <>
      <rect
        x="229"
        y="74"
        width="182"
        height="276"
        rx="16"
        className="art-surface"
      />
      <path d="M284 90h72m-33 241h-6" className="art-line" />
      <path
        d="M192 165v-33h40m176 0h40v33m0 90v34h-40m-176 0h-40v-34"
        className="art-line"
      />
      {[170, 190, 210, 230, 250].map((y, i) => (
        <path
          key={y}
          d={`M268 ${y}h${i === 4 ? 61 : 104}`}
          className="art-line"
        />
      ))}
      <path d="M167 211h306" className="art-accent-line" />
      <circle cx="464" cy="211" r="7" className="art-accent-fill" />
    </>
  );
}

export function ProjectVisual({
  kind,
  locale,
  title,
  large = false,
}: {
  kind: Visual;
  locale: Locale;
  title: string;
  large?: boolean;
}) {
  const copy = getSiteContent(locale);
  return (
    <figure
      className={`project-visual visual-${kind}${large ? " visual-large" : ""}`}
    >
      <div className="art-grid" aria-hidden="true" />
      <svg
        viewBox="0 0 640 420"
        role="img"
        aria-label={`${title} - ${copy.illustration.toLowerCase()}`}
      >
        <Drawing kind={kind} />
      </svg>
      <figcaption>
        <span>{copy.illustration}</span>
        <span aria-hidden="true">
          DHH /{" "}
          {kind === "remote"
            ? "VNC"
            : kind === "media"
              ? "REC"
              : kind === "storage"
                ? "TCP"
                : kind === "farm"
                  ? "IoT"
                  : kind === "news"
                    ? "WEB"
                    : "AI"}
        </span>
      </figcaption>
    </figure>
  );
}
