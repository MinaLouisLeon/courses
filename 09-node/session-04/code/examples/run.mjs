// npm run example 02   runs examples/02-*.ts (each one starts what it needs, shows its point and exits)
import { readdirSync } from "node:fs";
import { spawn } from "node:child_process";

const n = process.argv[2]?.padStart(2, "0");
const file = readdirSync(new URL(".", import.meta.url)).find((f) => n && f.startsWith(`${n}-`) && f.endsWith(".ts"));
if (!file) {
  console.error("Usage: npm run example <number>, for example: npm run example 03");
  process.exit(1);
}
spawn(process.execPath, ["--env-file-if-exists=.env", `examples/${file}`, ...process.argv.slice(3)], { stdio: "inherit" }).on("exit", (code) => process.exit(code ?? 0));
