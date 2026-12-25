// Checks one task folder:  npm run task tasks/01-props
// 1. tsc on that folder only (type errors fail the task)   2. the folder's tests with Vitest
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const folder = process.argv[2];
if (!folder || !existsSync(path.join(folder, "tsconfig.json"))) {
  console.error("Usage: npm run task <folder>   e.g.  npm run task tasks/01-props");
  process.exit(1);
}
const bin = (name) => path.join("node_modules", ".bin", process.platform === "win32" ? `${name}.cmd` : name);
const run = (cmd, args) => execFileSync(cmd, args, { stdio: "inherit", shell: process.platform === "win32" });

try {
  console.log(`\n▶ Type check: ${folder}`);
  run(bin("tsc"), ["-p", folder]);
  console.log("✓ No type errors\n\n▶ Tests");
  run(bin("vitest"), ["run", folder]);
} catch {
  process.exit(1);
}
