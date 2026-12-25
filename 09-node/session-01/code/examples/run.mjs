// npm run example 02   runs examples/02-*.ts (with --watch for the servers)
import { readdirSync } from "node:fs";
import { spawn } from "node:child_process";

const n = process.argv[2]?.padStart(2, "0");
const file = readdirSync(new URL(".", import.meta.url)).find((f) => n && f.startsWith(`${n}-`) && f.endsWith(".ts"));
if (!file) {
  console.error("Usage: npm run example <number>, for example: npm run example 05");
  process.exit(1);
}
const server = !["02", "04"].includes(n);
spawn(process.execPath, [...(server ? ["--watch"] : []), `examples/${file}`, ...process.argv.slice(3)], { stdio: "inherit" });
