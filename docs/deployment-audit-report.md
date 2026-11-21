# Deployed portfolio audit

Audit target: https://danghoanghuy-portfolio.vercel.app/ . Checked 21 November 2026. Local fixes only; no commit, push or deployment.

## Verified live findings and local fixes

| Live finding | Necessary local fix |
| --- | --- |
| All 26 published EN/VI pages advertise `https://portfolio-sable-eta-b4e5o9ya6o.vercel.app` in canonical, hreflang, Open Graph and Twitter image URLs. Sitemap and robots also use that alias. No localhost metadata was observed on the current live site. | `src/lib/site-config.ts` now fixes the canonical origin to the official domain. Removed environment/Vercel alias fallback. Existing metadata, layout metadataBase, sitemap and robots all consume this one origin. Updated `.env.example` and README accordingly. |
| `/en/opengraph-image` and `/vi/opengraph-image` return HTTP 500 on both official and advertised alias hosts. Public font URLs return 200. The previous server-function trace omitted both runtime-read fonts. | Added route-scoped `outputFileTracingIncludes` in `next.config.ts` for exactly the two required font files. The rebuilt trace now contains both. The candidate generates valid 1200x630 PNGs in both locales. Missing font packaging is a confirmed deployment defect; the precise live exception cannot be proven without Vercel function logs. Verify the deployed images after an approved redeployment. |
| The portfolio-source link `https://github.com/justinbiahoi05/portfolio` returns 404 without authentication, also confirmed by GitHub's public repository API. | Preserved the configured URL and set `repositoryPublic: false`; Legal omits the unavailable source-link block. Set it true only after the URL is publicly accessible. No repository settings were changed and no replacement URL was invented. |
| Localized 404 responses correctly return 404/noindex and render localized recovery UI, but browser document titles are empty. | Added localized title/description using React document metadata in the existing NotFoundContent component. Browser tests confirm the title on localized unknown pages and unknown projects. No visual redesign. |

## Other verified checks

- Root returns 308 to `/en`; all 26 localized public pages return 200. Thirty discovered internal destinations succeed, including legal/font-license/PDF links. Seven unknown/removed-route probes return 404, including unknown project slugs, `/zh`, Articles and Services.
- The GitHub profile and all seven project actions return 200: Google Play for VNC Viewer; XRecorder, file-storage-socket, Smart_Trash, smart_farm, NewsAggregator-Project and SafeBite on GitHub. No factual project copy or project links were changed.
- Sitemap has 26 EN/VI entries and three corresponding alternates per entry (en, vi, x-default). Candidate values all use the official origin. Robots permits crawling and advertises the official sitemap.
- All candidate page descriptions, localized OG locale values, Twitter large-image cards, canonical and hreflang values were checked. No localhost or previous alias appears in the candidate's audited metadata.
- The live PDF returns 200, `application/pdf`, and a valid PDF signature. Its SHA256 at audit was `935b242bfca9ebc60fef263308fde75b79b0b0940dbb96b3855a18cea4df4d52`.
- `public/resume.pdf` changed during the audit outside these edits (file timestamp 2026-11-21 06:13:16 UTC). It was preserved. The current local SHA256 is `21d21da072f951801f82166d0f60a5c906322774b27739f5b40ca6f6069eca8a`; the local server serves that valid PDF successfully. The deployed file remains the earlier version. No PDF was generated or modified by this audit.
- No original author branding was found in published non-legal pages or metadata. Paperframe attribution remains on Legal and required MIT/OFL license files are preserved.
- No matches for the checked private-key, GitHub-token, AWS-access-key or OpenAI-project-key signatures were found in the 26 live HTML documents, 15 discovered live JS chunks, 15 candidate JS chunks or 76 relevant local source/public text files. `/.env`, `/.env.local`, `/.git/config` and `/docs/personal/image.png` return 404. Only `.env.example` is tracked as an environment file. This is a bounded exposure/signature check, not a guarantee that every possible secret format is absent. No secret values were logged.

The raw 404 error shell does not initially include an HTML language attribute; actual browser rendering sets en/vi correctly and showed no page errors in the live 404 checks. This was distinguished from a broken localized recovery page.

## Validation actually executed

| Command/check | Result |
| --- | --- |
| `npm.cmd run typecheck` | PASS |
| `npm.cmd run lint` | PASS |
| `npm.cmd test` | PASS, 39 tests / 11 files, including stale/absent environment regression tests for canonical, hreflang, social, sitemap and robots URLs |
| `npm.cmd run build` | PASS, production webpack build; all 26 localized page routes generated |
| Production metadata audit over HTTP on port 4323 | PASS, 26 pages, 30 internal destinations, 8 remaining external destinations, seven 404 probes, both social images, PDF and exposure probes; zero candidate audit issues |
| `npm.cmd run test:e2e -- e2e/portfolio.spec.ts` with local production base URL | PASS, 7 browser tests, including all localized routes/metadata, 404 titles/assets, resume/project actions, root locale, navigation and theme regressions |
| Production font trace inspection | PASS, both required fonts present in localized image-function trace |
| `git diff --check` | PASS |

The build was deliberately run with `NEXT_PUBLIC_SITE_URL=http://localhost:4321`, the old alias as `VERCEL_PROJECT_PRODUCTION_URL`, and a preview host as `VERCEL_URL`. Actual built metadata still uses only the official domain. These values were process-local test inputs; no environment settings were changed in Vercel or local environment files.

Build ID: `BMMbyMX_tcrsKo_GqCkPP`. Node 24.14.1, Next.js 16.4.6, Windows, Microsoft Edge with extensions disabled. The Node worker's existing NO_COLOR/FORCE_COLOR warning is unrelated to browser/application errors. The browser suite captured no warnings/errors on its published-page route checks.

Evidence: `docs/qa/deployment-audit/deployed.json`, `local.json`, `font-trace.json`, `browser-summary.json`, `source-secret-scan.json`, `resume-comparison.json`. The candidate report explicitly distinguishes advertised production image URLs from the local URLs used to check candidate image bytes.

## Changed files

- `src/lib/site-config.ts`
- `next.config.ts`
- `src/app/[locale]/legal/page.tsx`
- `src/components/shared/NotFoundContent.tsx`
- `.env.example`, `README.md`
- New `src/lib/production-metadata.test.ts`
- `e2e/portfolio.spec.ts`
- This report and QA evidence; local ignored project-context update

The independently updated `public/resume.pdf` is present in Git status but is not an audit edit. Project MDX/dictionaries, project presentation, stylesheet, contact identity and license files were not changed. Nothing was staged or committed.

## Remaining action

The live site still has the verified alias/social-image/source-link issues until an authorized build/deployment includes these local changes. Retest official canonical/hreflang, sitemap/robots, both image endpoints and the intended PDF after deployment. Cloud function logs would be needed if the image error persists. The configured repository cannot be restored as a public source link until its public availability is confirmed.
