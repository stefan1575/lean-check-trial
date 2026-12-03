// The one check: each step in order, stopping at the first failure.
import { spawnSync } from "node:child_process";

const steps = [
  ["install", "npm ci --no-audit --no-fund"],
  ["no suppressions", `git grep --untracked -nE "(eslint|oxlint)-disable|@ts-(ignore|nocheck|expect-error)" -- src`, { failsWhenFound: true }],
  ["types", "npx tsc -b"],
  ["lint", "npx oxlint --type-aware --deny-warnings src"],
  ["tests", "npx vitest run"],
  ["build", "npx vite build"],
];

for (const [name, command, { failsWhenFound = false } = {}] of steps) {
  const started = Date.now();
  const { status } = spawnSync(command, { shell: true, stdio: "inherit" });
  const failed = failsWhenFound ? status === 0 : status !== 0;
  console.log(`${failed ? "FAILED" : "passed"}: ${name} (${((Date.now() - started) / 1000).toFixed(1)}s)`);
  if (failed) process.exit(1);
}
