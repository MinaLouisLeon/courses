// Checks one task folder: npm run task tasks/01-auth
// 1. type check   2. the folder's tests pass
// Folders with a mutants/ folder (task 02) also check YOUR tests: each mutant (a copy of the code with one planted
// bug) must make at least one of your tests fail, which proves your tests would catch that bug.
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const folder = process.argv[2];
if (!folder || !existsSync(path.join(folder, "tsconfig.json"))) {
  console.error("Usage: npm run task <folder>   e.g.  npm run task tasks/01-auth");
  process.exit(1);
}
const win = process.platform === "win32";
const bin = (name) => path.join("node_modules", ".bin", win ? `${name}.cmd` : name);
const tmp = mkdtempSync(path.join(tmpdir(), "task-"));

function runTests(env = {}) {
  const out = path.join(tmp, `r${Math.random().toString(36).slice(2)}.json`);
  const args = ["run", folder, "--reporter=json", `--outputFile=${out}`];
  spawnSync(bin("vitest"), args, { env: { ...process.env, ...env }, shell: win, stdio: env.MUTANT ? "ignore" : "inherit" });
  if (!existsSync(out)) return { passed: 0, failed: 1, todo: 0 };
  const r = JSON.parse(readFileSync(out, "utf8"));
  return { passed: r.numPassedTests, failed: r.numFailedTests + (r.numRuntimeErrorTestSuites ?? 0), todo: r.numTodoTests ?? 0 };
}

console.log(`\n▶ Type check: ${folder}`);
if (spawnSync(bin("tsc"), ["-p", folder], { stdio: "inherit", shell: win }).status !== 0) process.exit(1);
const dir = path.join(folder, "mutants");
const mutation = existsSync(dir);
console.log(`✓ No type errors\n\n▶ ${mutation ? "Your tests, on the real code" : "Tests"}`);
const real = runTests();
if (real.failed > 0) {
  console.log(`✗ ${real.failed} failing. Your tests must pass on the real code first.`);
  process.exit(1);
}
if (real.passed === 0) {
  console.log(`✗ No tests yet (${real.todo} to do). Replace the it.todo lines with real tests.`);
  process.exit(1);
}
if (!mutation) {
  console.log(`✓ ${real.passed} passing`);
  rmSync(tmp, { recursive: true, force: true });
  process.exit(0);
}
console.log(`✓ ${real.passed} passing${real.todo ? `, ${real.todo} still to do` : ""}\n\n▶ Mutants (each one has a planted bug)`);

let survived = 0;
for (const file of readdirSync(dir).sort()) {
  const target = file.replace(/\.m\d+(\.[jt]sx?)$/, "$1"); // cart.m1.ts → cart.ts
  const about = readFileSync(path.join(dir, file), "utf8").split("\n")[0].replace(/^\/\/ Mutant: /, "").replace(/\. Don't fix.*/, "");
  const result = runTests({ MUTANT: `${target}=${path.resolve(dir, file)}` });
  const caught = result.failed > 0;
  if (!caught) survived++;
  console.log(`${caught ? "✓ caught  " : "✗ SURVIVED"}  ${file.padEnd(24)} ${about}`);
}
rmSync(tmp, { recursive: true, force: true });
if (survived) {
  console.log(`\n✗ ${survived} mutant(s) survived: add tests that would fail with those bugs.`);
  process.exit(1);
}
console.log(`\n✓ Every mutant was caught (${real.todo} test(s) still marked todo).`);
