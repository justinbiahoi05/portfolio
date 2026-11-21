# Engineering project refinement

Implemented locally on 21 November 2026. No commit, push, deployment, dependency addition, or external application write was performed. Existing changes to `.gitignore`, `AGENTS.md`, `src/lib/metadata.ts`, and personal documents were preserved.

## Content and confirmed roles

All seven case studies have complete English and Vietnamese editions. Each separates product overview, role, personal contributions, technical approach, and relevant outcomes. Short titles, concise summaries, categories, technology lists, and one engineering highlight feed the shared cards on the homepage and project index. The four featured projects remain VNC Viewer, 3HRecorder, File Storage, and Smart Trash.

| Project | Role | Personal work and selected highlights |
| --- | --- | --- |
| VNC Viewer | Software Developer / Contributor | Two-person team. VNC library research, connections, UI, remote-control UX, and Play promotional graphics. Highlights: published Android product, VNC connectivity, remote-control interfaces. |
| 3HRecorder | Team Lead & Developer | Recording/audio, floating controls, facecam, video/photo/timeline editing, audio effects, media/project management, MP4/GIF and background exports, Whisper.cpp recognition, subtitle editing, SRT and burn-in. Highlights: Android recording, multimedia editing, offline subtitles, export workflows. |
| File Storage & Sharing System | Sole Software Developer (Team Project) | Complete software implementation across JavaFX, TCP server/protocol, multithreading, authentication, transfers, workspaces/sharing, password/expiry links, versions, rollback, and locking. Highlights: custom TCP, concurrency, version history, pessimistic locking. |
| Smart Trash | Team Lead & AI/Embedded Developer | ESP32, ESP32-CAM, wiring/hardware integration, YOLO/AI, and server implementation. Highlights: vision, camera firmware, embedded hardware, AI/server integration. Firebase monitoring and servo sorting are described as wider system capabilities. |
| Smart Farm | Team Lead & AI/Embedded Developer | ESP32-CAM, YOLO/AI, and server components. Highlights: AIoT, vision, camera upload, server-side AI. Flutter dashboard and wider device control remain team functionality. |
| News Aggregator | End-to-End Developer | Complete Java Servlet/JSP application, Jsoup extraction, topic aggregation, background workers, scheduled crawling, and MySQL integration. Highlights: Java web architecture, background processing, scheduling, extraction/persistence. |
| SafeBite | Team Lead & Sole Software Developer | Team project with independent software implementation: AI integration, Flutter application, UI, and application testing. Highlights: AI integration, mobile application, interface engineering, testing. ML Kit service and remote extraction/local classification paths are described accurately. |

File Storage and SafeBite are explicitly team projects. VNC and News Aggregator have no invented team-lead title. English and Vietnamese communicate the same confirmed responsibilities; compact cards avoid large leadership badges.

Removed actual `status` frontmatter/schema field and scope labels, generic Prototype values, public attribution-uncertainty prose, planned-backend notes, and editorial evidence tracking. No CSS concealment is used. Results are qualitative unless verified; only VNC has a numeric result. Its public Play listing showed 50K+ downloads on the review date, with that date retained in the case study.

## Shared layout and navigation

- `ProjectCaseStudy` composes the hero, semantic role/result definition list, technical highlights, conceptual visual, technology sidebar, MDX body, and pagination.
- `ProjectFacts` displays meaningful optional result/year fields without empty placeholders.
- `TechnicalHighlights` renders 2–4 project-specific highlights as a semantic list.
- `ProjectNavigation` supplies a visible top link (`← All Projects` / `← Quay lại dự án`) and bottom Previous / All Projects / Next links with project names.
- `src/lib/content/project-order.ts` owns the canonical sequence. `projectNeighbors` derives non-circular neighbors; VNC has no Previous, SafeBite has no Next.
- All internal links use the existing `PortfolioLink` and the centralized `projectPath` helper. Links work after direct deep-link visits, retain the locale, and start destination pages at the top. Locale switching continues to preserve the current slug and scroll position; history and anchors retain existing behavior.
- The existing metadata builder consumes each new localized title/summary for page, Open Graph, and Twitter metadata. Canonical and hreflang behavior is retained.

Routes: `/en/projects`, `/vi/projects`, and both localized versions of `vnc-viewer`, `3hrecorder`, `file-storage`, `smart-trash`, `smart-farm`, `news-aggregator`, and `safebite` under `/projects/[slug]`.

## Presentation and accessibility

Preserved the editorial palette, restrained typography, compact header controls, theme system, and existing SVG artwork. Refined the long project-title scale, role hierarchy, two-column highlights, and balanced case-study spacing. Highlights become one column on narrow screens; pagination becomes two directional cells plus a full-width index link.

Back links have a minimum 44px target. Pagination links use visible text and the existing focus indicators; navigation has a localized accessible label. Highlight numbering and ornamental arrows are hidden from assistive technology. No new animation library or client state was introduced. Subtle hover transitions obey the existing reduced-motion rule.

All source content is UTF-8. Vietnamese technology labels retain `Mạng máy tính` and `Đa luồng`; recognized technology names remain unchanged. Existing self-hosted Manrope/Newsreader and font licenses are retained. Text-integrity checks include nested highlight content and translated metadata.

## Files

New application files:

- `src/components/projects/ProjectCaseStudy.tsx`
- `src/components/projects/ProjectFacts.tsx`
- `src/components/projects/TechnicalHighlights.tsx`
- `src/components/projects/ProjectNavigation.tsx`
- `src/lib/content/project-order.ts`

Modified application files:

- `src/app/[locale]/projects/[slug]/page.tsx`
- `src/app/globals.css`
- `src/components/projects/ProjectCard.tsx`
- `src/content/site.ts`
- All 14 `src/content/projects/{slug}.{en,vi}.mdx` files
- `src/lib/content/schemas.ts`
- `src/lib/content/selectors.ts`
- `src/lib/i18n/locale-url.ts`

Validation and documentation:

- New `e2e/project-case-studies.spec.ts`
- Updated `e2e/refinements.spec.ts` for the new next-link selector
- Updated `src/lib/content/portfolio.test.ts` for confirmed roles, metadata completeness, order and edge cases
- New `docs/project-source-refresh.md`, this report, and `docs/qa/project-refinement/` artifacts
- Updated local, ignored `AI-TEMPLATE/context/PROJECT.md` with current authorization and architecture

## Actual validation

Environment: Windows, Node 24.14.1, Next.js 16.4.6, Playwright with Microsoft Edge 157.0.4341.60, extensions disabled. Final production build ID: `sH4lRthQf8tP8raLx0-tL`.

| Command / check | Actual result |
| --- | --- |
| `npm.cmd run lint` | PASS, exit 0 |
| `npm.cmd run typecheck` | PASS, Next route generation and TypeScript, exit 0 |
| `npm.cmd test` | PASS, 36 tests in 10 files |
| `npm.cmd run build` | PASS, webpack production build; all 14 project detail routes generated |
| `npm.cmd run test:e2e -- e2e/project-case-studies.spec.ts` on development port 4321 | PASS, 2 tests covering all 14 case studies, direct visits, links, first/last edges, contribution sections, locale switching, scroll, and keyboard back links |
| `$env:PORT='4323'; npm.cmd run start` | PASS, production server started successfully |
| `$env:PLAYWRIGHT_BASE_URL='http://127.0.0.1:4323'; npm.cmd run test:e2e` | PASS, 14 tests; 0 failed, flaky, or skipped |
| Responsive test within production suite | PASS, 390 combinations: 26 localized routes × widths 1440/1024/768/390/360 × system/light/dark. No overflow, header collisions, broken images, text-integrity findings, or captured console warnings/errors. All 30 discovered internal link targets returned successfully. |
| Production navigation/theme/contact/resume regression | PASS, including browser history, active-tab scroll, locale slug/scroll preservation, theme persistence/pre-hydration behavior, mobile menu, Gmail/mailto/copy actions, metadata, not-found routes and generated assets |
| Manual screenshot inspection | Reviewed all 7 saved production screenshots: home/selected work, Vietnamese listing, recorder desktop, storage dark desktop, farm dark tablet, SafeBite 360px, VNC dark 390px. No clipping or layout issues observed in these views. |
| `git diff --check` | PASS, no whitespace errors; Git's Windows LF/CRLF notices are informational |

The attempted `npm.cmd run dev` startup found port 4321 already occupied (`EADDRINUSE`). The existing development server was reused successfully and was not stopped. This is a startup-port condition, not a portfolio runtime error. The temporary production server was stopped after validation.

Playwright's Node worker printed a `NO_COLOR` / `FORCE_COLOR` environment warning. It is a runner warning, not a browser console or React warning. No errors were suppressed. The existing `globalNotFound` Next experiment remains enabled.

Saved machine-readable results: `docs/qa/project-refinement/e2e-summary.json`, `responsive-audit.json`, and `previews.json`; PNGs are alongside them. Counts describe executed assertions and UI combinations, not device coverage or measured performance.

Resume SHA256 remains `935B242BFCA9EBC60FEF263308FDE75B79B0B0940DBB96B3855A18CEA4DF4D52`. The original MIT license and public copy remain identical. No proprietary code, project screenshots, or hardware photographs were copied.

## Evidence and remaining limits

`docs/project-source-refresh.md` records refreshed primary links, unchanged pinned revisions for six repositories, and owner-confirmed attribution. The owner's direct confirmation is the source for leadership and personal work.

- Smart Farm's public repository documents server-side inference but does not include its Python server source. The confirmed server contribution is included; undocumented server internals and deployment claims are omitted.
- SafeBite has an ML Kit OCR service, but the active scanner uses remote extraction. Local TFLite analysis is a fallback; the full scanning pipeline is not described as offline. Empty standalone backend/report folders are not advertised as completed features.
- Recorder floating controls/background exports are implemented contributions. This review does not independently validate Android lifecycle behavior, and the current README describes UI/lifecycle qualifications. No public-release, performance, or recognition-accuracy claims were added.
- Existing original SVG concepts are explicitly labeled. Real screenshot/report reuse permission was not established, so no new real project media was added. No portrait is needed.
- Repository inspection and portfolio browser tests do not run the seven projects, their hardware, AI models, or native Android behavior. No accuracy, latency, throughput, customer, or leadership metrics were inferred.
- Browser checks use automated Edge and emulated viewports, not physical phones or a screen-reader audit. No deployment or production domain was verified.

## Local review

Use the existing server at `http://127.0.0.1:4321/en/projects` or `http://127.0.0.1:4321/vi/projects`. From `D:\portfolio`, `npm.cmd run dev` starts development when the port is free. For a separate production preview, run `npm.cmd run build`, then `$env:PORT='4323'; npm.cmd run start` and open `http://127.0.0.1:4323/en/projects`. No Bash/WSL is required.
