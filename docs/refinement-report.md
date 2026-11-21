# UI/UX refinement and bug-fix report

Scope: the existing portfolio in `D:\portfolio`, retaining its editorial design,
project facts, CV, email, licenses and EN/VI architecture. The initial refinement
request prohibited commits; the subsequent user instruction authorizes local
commits grouped by function. Push and deployment remain unauthorized. The pre-existing change to
the title separator in `src/lib/metadata.ts` is preserved.

## Confirmed causes and fixes

### Runtime warnings

The initial clean Edge development probe reproduced two application warnings
during client navigation:

1. `Encountered a script tag while rendering React component...`
2. `Detected scroll-behavior: smooth on the html element...`

The locale root layout emitted a raw inline theme script on client navigation.
The critical bootstrap now renders only during the document's SSR/hydration,
through `DocumentThemeScript`; it is not mounted again during client navigation.
No console/error/unhandled-rejection suppression was introduced.

`next/script` with `beforeInteractive` was investigated separately using the
installed Next.js guide. Its queued inline code avoided neither every client
script render nor a delayed theme initialization in this layout arrangement.
A first-frame probe on a dark OS with a stored light preference observed dark
frames before that queued bootstrap ran. The final document-only inline
bootstrap executes while parsing the head: the first five styled frames were
light, and EN/VI client navigation produced no script warning. This is why the
critical bootstrap intentionally remains synchronous SSR markup instead of
an after-hydration effect or a queued client script.

The HTML documents now declare `data-scroll-behavior="smooth"`, as required by
the installed Next.js version, including the global 404 document.

`M_ID` was subsequently reported fixed by the user. Investigation stopped at
that update; no application change is attributed to fixing it. The original
provided `chrome-extension://.../executors/200.js` origin is an extension
location, and was not evidence of a portfolio module failure.

### UTF-8 and Vietnamese text

Two stored technology labels were already damaged in the MDX bytes:
`M?ng m?y t?nh` and `?a lu?ng`. They are restored to `Mạng máy tính` and
`Đa luồng`. No factual project feature or contribution was changed.

The actual PowerShell pipeline was US-ASCII (code page 20127). A controlled
probe constructed the Unicode string with character codes and piped it to
Python; Python received `M?ng`. Thus declaring Python's file output UTF-8 does
not recover characters already lost on stdin. Those two labels had been
written through this lossy path during the earlier implementation.

The fixes use Unicode-preserving patches. Regression checks strictly decode
all project MDX and audit every rendered project field plus both dictionaries
for replacement characters, mojibake, question marks inside words and Chinese
text. URLs/source operators are not misclassified as natural-language text.
All four font cmap tables were checked against the 69 non-ASCII letter
codepoints used in public content: both Manrope weights and Newsreader normal
and italic contain every checked glyph.

For future PowerShell text pipelines, set `$OutputEncoding` to a UTF-8
encoding before sending Unicode to another process, or use a patch/editor
that preserves UTF-8. Do not blindly transcode files whose characters have
already become question marks.

### Header

EN/VI uses a compact segmented text control. The theme select is replaced by
an accessible menu with menuitemradio choices, selection state, icons,
chevron, arrow/Home/End navigation, outside click, Escape, Tab exit and focus
return without scrolling. OS changes, cross-tab storage updates, manual
preference persistence and storage-denied fallback remain supported.

Following the user's size correction, desktop controls use the same 14px,
regular-weight text as main navigation, smaller 40px frames and restrained
active styling. Mobile keeps 44px control rows and compacts the theme trigger
to an icon with a complete localized accessible name. Resume/CV links to the
real localized resume page; PDF downloads remain availability-gated.

### Contact

The previous primary action was a mailto link, whose behavior depends on a
configured OS/browser email handler. The primary action now opens Gmail's
composition URL in a new tab using `URLSearchParams` with the exact recipient.
A separate mailto action remains available, along with clipboard copy and an
announced success/failure status. Both locales explain the alternatives.

No email is sent automatically and no backend/API/service secret is used.
Tests intercept the external Gmail document to verify a real popup and its
recipient without signing in or sending a message. Gmail authentication and
the user's OS handler remain outside local portfolio control.

### Scroll behavior

Global `scroll-padding-top` caused Chromium to scroll a visible sticky-header
control into a different document position when it received focus. The probe
observed a jump from 700px to 332px before any theme selection. This also
changed the position that Back later restored.

The offset now uses `scroll-margin-top` only on content anchor targets.
`PortfolioLink` records explicit click intents through a scoped provider:
different pages/projects start at zero, active-page reselection scrolls up
without pushing history, and locale links preserve position. Anchor links keep
native/Next targeting. Back/Forward cancels pending click intents and remains
owned by Next/browser; no `history.scrollRestoration` override or global scroll
listener is installed. Theme selection and focus return do not move the page.

## Validation

Current focused checks already executed:

- Typecheck: passed.
- Lint: passed after placing document-only script handling in the root layout.
- Unit tests: 34 passed in 10 files.
- Focused dev browser checks: theme menu/keyboard/focus/scroll, active-page
  navigation/history/project transitions/locale position, Gmail popup targets,
  clipboard-denied fallback and first-frame theme initialization passed.

Final checks executed successfully:

| Command/check | Actual result |
| --- | --- |
| `npm.cmd run lint` | PASS, no errors or warnings |
| `npm.cmd test` | PASS, 34 tests / 10 files |
| `npm.cmd run typecheck` | PASS, Next type generation + TypeScript |
| `npm.cmd run build` | PASS, Next 16.4.6 webpack production build; 33 static outputs |
| `npm.cmd run test:e2e` against existing dev at port 4321 | PASS, 12 tests, 3.6 minutes |
| `PLAYWRIGHT_BASE_URL=http://127.0.0.1:4323` + `npm.cmd run test:e2e` against owned production server | PASS, 12 tests, 53.7 seconds |
| Strict source/generated-HTML UTF-8 checks | PASS; 28 generated HTML files inspected |
| Font cmap coverage | PASS; all 69 non-ASCII content letters in all four fonts |
| CV SHA-256 and MIT copy comparison | PASS; unchanged bytes |

Each browser run includes 390 route/width/theme combinations: 26 EN/VI public content
pages × widths 1440/1024/768/390/360 × system/light/dark. Utility assets and 404
cases are also exercised, separately from expected HTTP 404 console messages.

Both responsive runs recorded zero application console warnings/errors, no
overflow, no header collisions, no broken image elements and successful internal
link targets. Results are saved as [development JSON](qa/refinement-development.json)
and [production JSON](qa/refinement-production.json). These are 12 scenarios run
against two build modes, with 390 UI combinations per mode, not 780 independent
test scenarios. The matrix loads each route once and exercises its full live
viewport/theme combinations; theme persistence/reload has its own scenario.

The dev suite deliberately used the user's already-running server; an attempted
second dev server declined to acquire the existing Next dev lock. That server
was neither killed nor replaced. The separate owned production server was on
4323 and is stopped after verification.

An early focus/scroll test failed before the content-anchor offset fix. A separate
early dev navigation attempt reported a transient unlocated HTTP 404 while the
live source was being changed; it did not recur in the settled repeat or either
complete final suite. No error filtering was added to obtain the final passes.
The initial reload-heavy matrix was interrupted and reorganized to load each
route once before testing all its states; no responsive assertions were removed.

The test runner still prints an environment-level NO_COLOR/FORCE_COLOR notice.
Next also prints the existing `globalNotFound` experimental-feature notice at
build/start. Neither is an application browser warning; neither was suppressed.

Actual production review captures: [compact header](previews/refinement/header-desktop.png),
[theme menu](previews/refinement/theme-menu.png),
[Vietnamese contact at 360px](previews/refinement/contact-mobile.png).

## Clean browser reproduction

For a manual check in Cốc Cốc, use a newly created browser profile and disable
all extensions in its extension settings before opening the portfolio. Merely
using a private window is insufficient if extensions are permitted there.
Open DevTools, enable Preserve log, reload `/en`, switch to VI, open a project,
use the theme menu and navigate Back/Forward. Record the full source URL and
stack for any remaining error. Then enable extensions one at a time only if
the clean profile stays clear. `M_ID` itself no longer requires investigation
because the user reported it resolved.

Automated checks use an isolated Playwright browser context and explicit
`--disable-extensions`. The default installed browser is Microsoft Edge.
An installed compatible browser can be selected with
`PLAYWRIGHT_EXECUTABLE_PATH`; no Cốc Cốc binary was available at the common
installation paths checked. No user browser profile or extension was changed.

## Files

Main application changes are the document script guard, header/theme/language
controls, contact URL helper and copy, scoped navigation links/provider, content
anchor CSS, and the two corrected MDX technology labels. Existing internal links
use the shared wrapper while retaining their server-rendered page/content
architecture. Tests add encoding/URL regressions, keyboard and scroll scenarios,
first-frame capture and the responsive route matrix. Screenshot tooling is
updated for the theme menu. No new dependency is required.

## Limits

No real Gmail login/send, OS mail-client launch, physical-device test, formal
screen-reader audit or external project runtime validation is claimed. Project
facts and the full original PDF are unchanged. Source/asset audit is local;
there was no deployment.
