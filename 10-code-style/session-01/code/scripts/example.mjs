// npm run example 03   runs examples/03-*'s tests with every test name printed: each test shows one point
import { readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";

const n = process.argv[2]?.padStart(2, "0");
const folder = readdirSync("examples").find((f) => n && f.startsWith(`${n}-`));
if (!folder) {
  console.error(
    "Usage: npm run example <number>   (01 to 04). npm run dev opens them all in the browser.",
  );
  process.exit(1);
}
const { status } = spawnSync(
  "npx",
  ["--no-install", "vitest", "run", `examples/${folder}`, "--reporter=verbose"],
  { stdio: "inherit" },
);
process.exit(status ?? 1);
