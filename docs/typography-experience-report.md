# Typography and professional experience

Implemented locally on 21 November 2026, extending the uncommitted project-refinement work. No commit, push or deployment was performed.

## Display typography

Normalized the audited human-readable strings to ASCII hyphens in:

- EN/VI dictionaries: university names, education ranges, introductory text and illustration caption.
- Project SEO titles: VNC Viewer, 3HRecorder, Smart Trash and Smart Farm in both locales. Existing metadata generation carries these titles into page, Open Graph and Twitter titles.
- About: client-server skill labels and Vietnamese system descriptions.
- Project illustration accessibility labels.
- Global not-found metadata and the application manifest name.

The new experience dates also use ASCII hyphens. Home, About, Projects, all 14 case-study routes, Contact, Resume and Legal were audited in both languages, including visible text, document titles, metadata, accessible labels, tooltips and image alt text. Localized/global 404 titles and the manifest were checked separately.

No runtime blanket replacement was added. Source changes were restricted to identified display-copy locations. ASCII operators, CSS custom properties, CLI flags, regexes, identifiers, URLs, slugs, YAML/Markdown delimiters, HTML comments, third-party files, licenses and code examples were not normalized. Historical documentation and original personal source documents were outside this content edit.

## Project headings

Added optional validated `headingTitle` and `subtitle` metadata. The shared case-study template renders one h1 for the project name, then a separate descriptive paragraph and the existing summary. Full metadata titles are retained for SEO.

| Main heading | English subtitle | Vietnamese subtitle |
| --- | --- | --- |
| VNC Viewer | Remote Desktop Application | Ứng dụng điều khiển máy tính từ xa |
| 3HRecorder | Screen Recorder & Media Editor | Ghi màn hình & chỉnh sửa đa phương tiện |
| File Storage & Sharing System / Hệ thống lưu trữ & chia sẻ tệp | Client-Server File Management | Quản lý tệp theo kiến trúc client-server |
| Smart Trash | AI-Powered Waste Sorting | Phân loại rác bằng AI |
| Smart Farm | AIoT Monitoring System | Hệ thống giám sát nông nghiệp AIoT |

News Aggregator and SafeBite retain a single name heading without an unnecessary subtitle. Balanced wrapping is applied without forced line breaks. Hyphenated subtitle words use an inline non-wrapping span, preserving literal ASCII text and avoiding a line ending with `AI-` or `Client-`. The responsive heading scale remains readable at 360px.

## Verified work experience

Reviewed the owner-provided CV image at `docs/personal/image.png`, which shows FAU, Mobile Developer Intern, 09/2025 to Present. The owner's latest task confirms the same role and responsibilities. No completed end date was found in these sources.

The new shared `ExperienceSection` appears on About after the introduction and before Education. Resume uses the same component and dictionary data, preventing conflicting role descriptions.

English: Professional Experience; Mobile Developer Intern; FAU; September 2025 - Present.

Vietnamese: Kinh nghiệm làm việc; Thực tập sinh phát triển ứng dụng di động; FAU; Tháng 9/2025 - Hiện tại.

The summary covers Flutter interface implementation, navigation, state management and user interactions. Three concise responsibility items cover UI/user-facing features with BLoC; transitions, animation and screen consistency; debugging, performance refinement, testing and technical documentation. No metrics, additional jobs, leadership claims, company product details or project-to-employer attribution were added.

The layout reuses the editorial section grid and dividers, with a clear position heading, company, semantic start-date `time`, readable bullet list, responsive stacking and existing theme colors. Existing About skills, engineering approach and contact CTA remain available. Employer information was not added to the homepage.

Resume actions now consistently read `Resume` / `CV`. They continue to download the real `/resume.pdf`, or use the existing safe fallback if the asset is unavailable. The PDF was not edited: before and after SHA256 is `935B242BFCA9EBC60FEF263308FDE75B79B0B0940DBB96B3855A18CEA4DF4D52`.

## Files changed in this task

- New `src/components/shared/ExperienceSection.tsx`
- `src/content/site.ts`
- `src/app/[locale]/about/page.tsx`
- `src/app/[locale]/resume/page.tsx`
- `src/app/globals.css`
- `src/app/manifest.ts`
- `src/app/global-not-found.tsx`
- `src/components/projects/ProjectCaseStudy.tsx`
- `src/components/projects/ProjectVisual.tsx`
- `src/lib/content/schemas.ts`
- Ten project MDX files: EN/VI pairs for `vnc-viewer`, `3hrecorder`, `file-storage`, `smart-trash`, `smart-farm`
- `src/components/shared/ResumeLink.test.tsx`
- `src/lib/content/text-integrity.test.ts`
- `e2e/refinements.spec.ts`
- New `e2e/typography-experience.spec.ts`
- This report, `docs/qa/typography-experience/` evidence and local ignored `AI-TEMPLATE/context/PROJECT.md`

Pre-existing unrelated `.gitignore`, `AGENTS.md`, `src/lib/metadata.ts` and personal documents were preserved. Original license and public license copy remain identical.

## Executed validation

Windows, Node 24.14.1, Next.js 16.4.6, automated Microsoft Edge 157.0.4341.60 with extensions disabled. Production build ID: `wsFmKBQPDZx7V51y6atiA`.

| Command | Result |
| --- | --- |
| `npm.cmd run lint` | PASS, exit 0 |
| `npm.cmd run typecheck` | PASS, route generation and TypeScript, exit 0 |
| `npm.cmd test` | PASS, 36 tests in 10 files |
| `npm.cmd run build` | PASS, webpack production build with both locales and all project routes |
| `npm.cmd run test:e2e -- e2e/typography-experience.spec.ts` | PASS on the existing development server, 2 tests |
| `$env:PORT='4323'; npm.cmd run start` | PASS, production preview started |
| `$env:PLAYWRIGHT_BASE_URL='http://127.0.0.1:4323'; npm.cmd run test:e2e` | PASS, 16 tests, 0 failed/flaky/skipped |
| Display-source `rg` audit | No remaining target long-dash characters in application/public text sources; original PDF/fonts/licenses excluded. `rg` exit 1 means no matches. |
| `git diff --check` | PASS, no whitespace errors; Windows LF/CRLF notices are informational |

The production suite includes 390 live UI combinations: 26 localized routes, five widths (1440, 1024, 768, 390, 360), and system/light/dark preferences. It checks overflow, header collisions, images, text integrity, long dashes and captured browser warnings/errors. All 30 discovered internal link destinations succeeded. The new tests also check all seven heading names in each language at every required width and use text-range geometry to detect broken hyphenated subtitle words.

New experience assertions check matching About/Resume content, exact titles and dates, BLoC responsibilities, localized Resume/CV labels and a successful real PDF response. Existing regressions cover locale routing, themes/persistence/pre-hydration behavior, keyboard/mobile navigation, scroll/history, project links, metadata, contact actions and not-found/assets. No browser console errors or warnings were captured by the suite.

Saved actual report summaries, responsive audit attachment, viewport/theme manifest and nine production screenshots under `docs/qa/typography-experience/`. All nine screenshots were visually inspected: English About/home, Vietnamese About/home, both-language project details, and representative 1440/1024/768/390/360px layouts in system/light/dark. No clipping, broken Vietnamese text or layout problems were observed in those views.

## Remaining limits

No known issue remains within the executed checks. The original PDF and license text are intentionally preserved, including any original typography. Automated Edge/emulated viewport testing is not a physical-device or screen-reader audit. The Node test runner prints an existing `NO_COLOR`/`FORCE_COLOR` environment warning; it is not an application warning and was not suppressed.

Review at `http://127.0.0.1:4321/en/about` and `/vi/about` using the existing development server. The temporary production server is stopped after validation. No dependency or hosting configuration was added.
