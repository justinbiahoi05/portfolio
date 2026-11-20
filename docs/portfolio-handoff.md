# Portfolio implementation handoff

Implemented locally in `D:\portfolio` for Dang Hoang Huy, 2026-11-21.
No push, remote setting change, or deployment was performed. The user's final
instruction authorized local commits at validated checkpoints.

## Result

The upstream template has become a personal Software Engineering portfolio:
original editorial design, English/Vietnamese content, seven project case
studies, light/dark/system themes, responsive navigation, contact interactions,
the real resume, localized metadata and original vector artwork.

The homepage positions Huy across networking, mobile, multimedia, AI integration
and connected devices. It does not use employer-led branding. No articles,
services, testimonials, clients, invented proficiency scores or fabricated
performance metrics are included.

## Routes

| Route | Behavior |
| --- | --- |
| `/` | Permanent redirect to `/en`, independent of browser language |
| `/en`, `/vi` | Localized homepages |
| `/{locale}/about` | Biography, education, categorized skills and approach |
| `/{locale}/projects` | Seven-project index |
| `/{locale}/projects/{slug}` | Reusable localized MDX case study |
| `/{locale}/contact` | Exact email, copy interaction, GitHub, location |
| `/{locale}/resume` | Original PDF download, education, discreet CV experience |
| `/{locale}/legal` | MIT/font/media credits |
| `/resume.pdf` | Verified original PDF bytes |
| `/{locale}/opengraph-image` | Generated localized PNG shared by OG/Twitter metadata |
| `/icon`, `/apple-icon`, `/favicon.svg` | Original personal icons |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Site metadata |

Legacy unprefixed about/projects/contact paths redirect to English. Chinese and
retired article/service pages are not supported. Localized missing routes and
unknown project slugs return 404 with noindex; unsupported `/zh` returns the
English global 404. `globalNotFound` follows the installed Next.js documentation
for a top-level dynamic root layout and remains an experimental Next flag.

## Localization and content architecture

`src/app/[locale]/layout.tsx` sets the actual HTML `lang` on the server. Only
`en` and `vi` are valid. UI copy uses a typed shared-key dictionary in
`src/content/site.ts`. Case studies use paired `.en.mdx`/`.vi.mdx` files with
stable slugs. Translation is editorial rather than a string-for-string rendering.

The useful Paperframe MDX infrastructure was retained: filesystem loading,
gray-matter parsing, Zod contracts, duplicate translation guards, stable-slug
validation and per-loader caching. Next pages render MDX on the server through
`next-mdx-remote/rsc`; React request caching avoids repeated collection reads.
The old query/cookie language system and animated duplicated content layers
were replaced by explicit locale routes and ordinary accessible links.

The language switcher retains known pages/project identifiers and falls back
to localized home for unknown destinations. Every page has localized titles,
descriptions, canonical, EN/VI/x-default hreflang, OG and Twitter metadata.
The sitemap includes all 26 public localized content pages and their alternates.

## Theme, motion and accessibility

- System preference is the default; manual light/dark/system selection persists
  under `dhh-theme`. A head initializer applies it before React hydration/paint.
- Theme changes respond to OS preference changes and storage events. Storage
  failures still leave the in-tab theme usable.
- CSS tokens cover page surfaces, text, dividers, controls and artwork in both
  themes. Manrope/Newsreader are local and include Vietnamese characters.
- CSS handles button/card feedback and menu-line transitions; an
  IntersectionObserver reveals content once without continuous animation.
  Content remains present without JavaScript. Reduced motion disables reveals,
  transforms and smooth scrolling.
- Semantic main/nav/footer, skip link, visible keyboard focus, labeled language
  and theme controls, disclosure navigation, Escape-to-close/focus return, and
  accessible email-copy status are implemented. Mobile controls have explicit
  touch target sizing. This is not a formal WCAG certification.

## Projects and evidence boundaries

1. **VNC Viewer**: library evaluation, VNC connection work, interface/interaction
   improvements and Play promotional assets from the supplied CV/brief.
   Google Play confirms 50K+ downloads at inspection. Source remains proprietary.
2. **3HRecorder**: all supplied contribution categories are retained, including
   floating controls, facecam, editing, export, Whisper.cpp subtitles, media
   storage, persistence and background export work. Current repository release
   limitations are separately explained; contribution history is not erased.
3. **File Storage & Sharing**: TCP client/server, concurrency, auth, sharing,
   expiry/password controls, versioning, rollback, pessimistic locking, search.
   The repository names Huy and dates the project to December 2025.
4. **Smart Trash**: code-backed camera/YOLO/ESP32/servo/Firebase system scope.
5. **Smart Farm**: team Flutter/Firebase/ESP32-CAM system and model artifacts.
6. **News Aggregator**: Servlet/JSP/MySQL/Jsoup, MVC, scheduled workers/job queue.
7. **SafeBite**: existing scanner, Groq online processing, ML Kit OCR service,
   TFLite and Firebase source components. Planned features are not presented as
   finished; no medical-validation claim is made.

Exact individual module ownership for Smart Trash, Smart Farm, SafeBite and the
News Aggregator is not established by the available evidence. These pages use
system-level descriptions. Project repositories were inspected, not executed;
no hardware/model/performance validation was performed.
Primary URLs and pinned source revisions: [project evidence](project-evidence.md).

## Assets and the CV

All project illustrations, the hero graphic, monogram and icons are original
SVG/CSS/typographic work. Figures are labeled conceptual; no real screenshot or
hardware photograph is invented. No external project media was reused without
confirmed permission. [Asset provenance](asset-sources.md) includes font sources
and licenses.

`public/resume.pdf` is identical to the supplied local CV, including all its
content. SHA-256 comparison passed. The original MIT license is preserved and
available publicly as `public/LICENSE.txt`. The personal source directory is
left outside the implementation commits.

## Actual validation

Environment: Windows PowerShell, Node 24.14.1, npm 11.11.0, installed Next
16.4.6, React 19.2.4, Vitest 4.1.12, Playwright with installed Microsoft Edge
headless. Tests ran against the real local production server at port 4321.

| Command/check | Result |
| --- | --- |
| `node --check scripts/run-local-next.mjs` | PASS |
| `npm.cmd run dev -- --help`, `npm.cmd run start -- --help` | PASS; direct Next CLI, no Bash |
| `npm.cmd run dev` plus browser request to `/en` | PASS; webpack MDX dev rendering |
| `npm.cmd run lint` | PASS; zero ESLint errors/warnings |
| `npm.cmd run typecheck` | PASS; Next route generation + TypeScript |
| `npm.cmd test` | PASS; 31 tests across 8 files |
| `npm.cmd run build` | PASS; 33 generated static outputs, including 26 localized content pages |
| `npm.cmd run start` | PASS; production server starts on Windows |
| `npm.cmd run test:e2e` | PASS; 7 browser scenarios, no retries |
| `node scripts/capture-preview.mjs` | PASS; 4 page captures and Vietnamese OG PNG |
| Resume SHA-256 and MIT copy comparison | PASS |
| Identity/Chinese scan in runtime source | PASS; Paperframe only in intentional legal credit; rejected Chinese locale fixtures only in tests |
| `git diff --check` | PASS |

E2E verifies 26 EN/VI pages, canonical/hreflang, one H1, HTML language,
no page/console errors on those routes, explicit English default for a
Vietnamese browser, nested project language switching, active navigation,
theme persistence and OS changes, reduced motion, mobile menu/Escape focus,
copying the exact email, project outbound URLs, real PDF bytes, generated
assets, sitemap project coverage and localized missing-page UI.

No horizontal overflow was found at 1440px on all content pages, or at
320/390/768/1024/1280px on the tested Vietnamese home/about/contact/file-storage
pages. Browser checks used Edge on Windows and emulated viewport sizes; these
are not physical-device, Safari/Firefox, screen-reader, or exhaustive WCAG tests.
No measured FPS, Lighthouse score or production deployment result is claimed.

Initial failures were addressed: a JSX closing tag was fixed; old dev route
types were regenerated by starting the actual updated dev server; type generation
and build were then run sequentially to avoid racing generated files. Assertions
were not removed to hide those failures. The retired query-locale/overlay tests
were replaced by prefix-route/theme/browser coverage; loader/identity guards
remain covered. A Node runner NO_COLOR/FORCE_COLOR warning is environmental;
the inspected application's browser console was clean.

## Files and maintenance

Main change groups:

- `src/app/`: new locale root/pages/404/error/metadata, new CSS design system;
  obsolete unprefixed template pages and demo metadata removed.
- `src/components/`: new responsive shell, theme/language/copy/reveal controls,
  project artwork/cards and reusable editorial sections.
- `src/content/`: typed EN/VI dictionary and 14 genuine MDX case studies;
  seeded articles/services/projects and Chinese files removed.
- `src/lib/`: retained/adapted content pipeline, locale URLs, metadata, fonts,
  theme initialization, resume availability and focused tests.
- `public/`: genuine PDF, local fonts/licenses, favicon and public MIT notice;
  unused template SVGs removed.
- `package.json`, lockfile, `next.config.ts`, `vitest.config.mts`,
  `playwright.config.ts`, `e2e/`, `scripts/`: Windows workflow, Next flags,
  tests and reproducible screenshots. The user's existing Next 16.4.6 upgrade
  was retained; no new frontend runtime dependency was added. Playwright is
  development-only. Prettier was run as a temporary formatting tool.
- `README.md`, development/asset/evidence/handoff docs and `docs/previews/`:
  accurate operation and review artifacts. Old upstream docs are historical.
- `AI-TEMPLATE/context/PROJECT.md`: local context refreshed; the template is
  still excluded by the user's existing ignore rule.

## Run and deploy

Development: `npm.cmd ci`, then `npm.cmd run dev`, open
<http://127.0.0.1:4321>. Production preview: `npm.cmd run build`, then
`npm.cmd run start`. Use a separate terminal for `npm.cmd run test:e2e`.
See [local development](local-development.md) for ports/browser options.

Vercel instructions are in [README](../README.md#vercel-deployment-when-approved).
Use the Next.js preset, `npm ci`, and `npm run build`; set the real
`NEXT_PUBLIC_SITE_URL` before building. No production origin is supplied yet,
so local checks use localhost. No secrets or third-party service are needed.
Push and deploy only when separately approved.

## Preview artifacts

- [English desktop](previews/home-en-desktop.png)
- [Vietnamese dark](previews/home-vi-dark.png)
- [Vietnamese mobile](previews/home-vi-mobile.png)
- [Case study](previews/case-study-desktop.png)
- [Vietnamese social preview](previews/social-preview-vi.png)

These are actual browser/server outputs. Full-page screenshots use reduced
motion so below-fold reveal elements remain visible in a single capture.
