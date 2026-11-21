# Local development

Use Node.js 20.19 or later and npm. On Windows PowerShell use `npm.cmd` if
execution policy blocks `npm.ps1`. Bash and WSL are not required.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open <http://127.0.0.1:4321>. The Node launcher runs Next directly, keeps
`--webpack` for local MDX rendering, and never kills existing processes. Stop
the owned server with Ctrl+C. If the port is occupied, stop your server or choose
another port with `$env:PORT = '4322'` before running the command.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run start
```

Production start uses the same host and port and requires a successful build.
For a raw Next command use `npm.cmd run dev:raw` or `npm.cmd run start:raw`;
these do not set the fixed host/port. Vercel runs the ordinary Next production
build and does not need the local launcher.

Run `npm.cmd run typecheck` and `npm.cmd run build` sequentially: both generate
Next route types. If you have an old `.next/dev/types` tree after changing route
structure, start the new dev server once to regenerate its own types rather than
editing generated files or disabling assertions.

For browser checks, keep a server running in one terminal and run
`npm.cmd run test:e2e` in another. Tests use the installed Microsoft Edge by
default; set `$env:PLAYWRIGHT_CHANNEL = 'chrome'` for installed Google Chrome.
For a custom server origin set
`$env:PLAYWRIGHT_BASE_URL = 'http://127.0.0.1:4322'` in the test terminal.

To refresh the checked-in desktop/mobile/social previews, run
`node scripts/capture-preview.mjs` against the existing server. Screenshots use
reduced motion to capture the full content without scroll animation timing.

## Unicode and browser refinement checks

Keep source files UTF-8. Windows PowerShell may use US-ASCII for native-process
pipelines even when Python itself uses UTF-8. Before piping Vietnamese text,
set `$OutputEncoding = [System.Text.UTF8Encoding]::new($false)`, or use a
Unicode-preserving editor/patch. `npm.cmd test` includes encoding regressions
covering dictionaries, every project metadata field, and case studies.

The E2E suite uses isolated browser contexts with extensions disabled. It covers
the custom theme menu, email targets, navigation/history scroll, first-frame
theme initialization and all 390 route/viewport/theme combinations. For an
installed compatible Chromium browser, optionally set
`PLAYWRIGHT_EXECUTABLE_PATH` to its executable path; this does not change the
user's normal browser profile. Gmail tests intercept the external destination
and never sign in or send email.

See [the refinement report](refinement-report.md) for root causes, clean-profile
steps and actual dev/production verification.
