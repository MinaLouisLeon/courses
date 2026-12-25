// npm run task tasks/02-split-component
// Checks a task the way a pull request would be checked: formatted (Prettier), no lint errors or warnings (ESLint),
// type-safe (tsc), and the behaviour unchanged (the task's tests).
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";

const folder = process.argv[2]?.replace(/\/$/, "");
if (!folder || !existsSync(folder)) {
  console.error("Usage: npm run task tasks/<folder>   (or solutions/<folder>)");
  process.exit(1);
}

const steps = [
  ["Formatting (Prettier)", ["prettier", "--check", "--ignore-path", ".gitignore", folder]],
  ["Lint (ESLint, no warnings allowed)", ["eslint", "--max-warnings", "0", folder]],
  ["Types (tsc)", ["tsc", "-p", `${folder}/tsconfig.json`]],
  ["Behaviour (tests)", ["vitest", "run", folder]],
];

let failed = 0;
for (const [label, args] of steps) {
  console.log(`\n▶ ${label}`);
  const { status } = spawnSync("npx", ["--no-install", ...args], { stdio: "inherit" });
  console.log(status === 0 ? `✔ ${label}` : `✘ ${label}`);
  if (status !== 0) failed++;
}
console.log(
  failed
    ? `\n${failed} of ${steps.length} checks failed.`
    : `\nAll ${steps.length} checks passed. Ready for review.`,
);
process.exit(failed ? 1 : 0);
