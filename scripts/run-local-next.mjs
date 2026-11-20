import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const mode = process.argv[2];

if (!["dev", "start"].includes(mode)) {
  console.error(
    "Usage: node scripts/run-local-next.mjs <dev|start> [Next.js options]",
  );
  process.exit(1);
}

// Run Next with Node directly: no Bash, WSL, shell quoting or process killing.
// Keep webpack for the existing next-mdx-remote/rsc rendering pipeline.
const args = [require.resolve("next/dist/bin/next"), mode];
if (mode === "dev") args.push("--webpack");
args.push("--hostname", process.env.HOST || "127.0.0.1");
args.push("--port", process.env.PORT || "4321", ...process.argv.slice(3));

const child = spawn(process.execPath, args, {
  stdio: "inherit",
  env: process.env,
});
child.on("error", (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => child.kill(signal));
}
child.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
