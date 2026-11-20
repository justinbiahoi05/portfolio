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
