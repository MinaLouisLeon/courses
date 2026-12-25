// npm run task tasks/01-spec        (or tasks/02-tdd, tasks/03-fix-tests, solutions/…)
// Checks a task the way its README describes. Each task folder has a task.json saying which kind of check it gets:
//   spec       the spec is complete and testable (scripts/check-docs.mjs), plus the task's own requirements
//   tdd        your tests pass, cover every criterion, the acceptance check passes on your code, and every mutant
//              (a copy of a correct solution with one planted bug) makes at least one of your tests fail
//   fix-tests  your tests pass in several time zones, at several moments and in shuffled orders, and catch every mutant
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { readSpec } from "./spec.mjs";

const folder = process.argv[2]?.replace(/[\\/]+$/, "");
const name = folder && path.basename(folder);
const taskDir = name && path.join("tasks", name); // solutions/X uses tasks/X's task.json and mutants
if (!folder || !existsSync(folder) || !existsSync(path.join(taskDir, "task.json"))) {
  console.error("Usage: npm run task tasks/<task>   e.g.  npm run task tasks/02-tdd");
  process.exit(2);
}
const task = JSON.parse(readFileSync(path.join(taskDir, "task.json"), "utf8"));
const isSolution = path.resolve(folder) !== path.resolve(taskDir);
const jest = existsSync("jest.config.js");
const win = process.platform === "win32";
const bin = (n) => path.join("node_modules", ".bin", win ? `${n}.cmd` : n);
const tmp = mkdtempSync(path.join(tmpdir(), "task-"));
const ok = (text) => console.log(`✓ ${text}`);
function stop(text) {
  console.log(`✗ ${text}`);
  rmSync(tmp, { recursive: true, force: true });
  process.exit(1);
}

/** Runs test files with the project's runner; returns counts and each test's name and status. */
function runTests(files, { env = {}, shuffle, quiet = false } = {}) {
  const out = path.join(tmp, `r${Math.random().toString(36).slice(2)}.json`);
  files = files.map((f) => f.replaceAll("\\", "/")); // Jest reads the paths as patterns: no Windows backslashes
  const order = shuffle ? (jest ? ["--randomize", `--seed=${shuffle}`] : ["--sequence.shuffle", `--sequence.seed=${shuffle}`]) : [];
  const args = jest ? [...files, "--json", `--outputFile=${out}`, ...order] : ["run", ...files, "--reporter=json", `--outputFile=${out}`, ...order];
  spawnSync(bin(jest ? "jest" : "vitest"), args, { env: { ...process.env, TASK: "1", ...env }, shell: win, stdio: quiet ? "ignore" : "inherit" });
  if (!existsSync(out)) return { passed: 0, failed: 1, todo: 0, tests: [] };
  const r = JSON.parse(readFileSync(out, "utf8"));
  const tests = r.testResults.flatMap((s) => s.assertionResults.map((t) => ({ name: t.fullName ?? t.title, status: t.status })));
  return {
    passed: r.numPassedTests,
    failed: r.numFailedTests + (r.numRuntimeErrorTestSuites ?? 0) + (r.numFailedTestSuites && !r.numFailedTests ? 1 : 0),
    todo: r.numTodoTests ?? 0,
    tests,
  };
}

function mutants(files) {
  const dir = path.join(taskDir, "mutants");
  console.log("\n▶ Mutants (each is the correct code with one planted bug)");
  let survived = 0;
  for (const file of readdirSync(dir).sort((a, b) => a.localeCompare(b, "en", { numeric: true }))) {
    const target = file.replace(/\.m\d+(\.ts)$/, "$1"); // returns.m3.ts → returns.ts
    const about = readFileSync(path.join(dir, file), "utf8").split("\n")[0].replace(/^\/\/ Mutant: /, "").replace(/\. Don't fix.*/, "");
    const caught = runTests(files, { env: { MUTANT: `${target}=${path.resolve(dir, file)}` }, quiet: true }).failed > 0;
    if (!caught) survived++;
    console.log(`${caught ? "  ✓ caught  " : "  ✗ SURVIVED"}  ${file.padEnd(20)} ${about}`);
  }
  if (survived) stop(`${survived} mutant(s) survived: add tests that would fail with those bugs`);
  ok("Every mutant was caught");
}

function typecheck() {
  console.log("▶ Type check");
  if (spawnSync(bin("tsc"), [], { stdio: "inherit", shell: win }).status !== 0) stop("Fix the type errors first");
  ok("No type errors");
}

if (task.type === "spec") {
  const file = path.join(folder, task.file);
  console.log(`▶ The spec: ${file}`);
  const docs = spawnSync(process.execPath, [path.join("scripts", "check-docs.mjs"), file], { stdio: "inherit" });
  const spec = readSpec(file);
  const extra = [];
  if (spec.stories.length < task.minStories) extra.push(`write at least ${task.minStories} user stories (you have ${spec.stories.length})`);
  const mine = spec.criteria.filter((c) => c.id.startsWith(`${task.prefix}-`));
  if (mine.length < task.minCriteria) extra.push(`write at least ${task.minCriteria} acceptance criteria named ${task.prefix}-01, ${task.prefix}-02… (you have ${mine.length})`);
  const criteriaText = mine.map((c) => c.body).join("\n").toLowerCase();
  for (const word of task.mention) if (!criteriaText.includes(word.toLowerCase())) extra.push(`use "${word}" in a criterion's example: real values make it testable`);
  for (const e of extra) console.log(`  ✗ ${e}`);
  if (docs.status !== 0 || extra.length) stop("Not done yet");
  ok(`Done: ${spec.stories.length} stories, ${mine.length} acceptance criteria, every rule covered`);
}

if (task.type === "tdd") {
  const tests = path.join(folder, task.tests);
  typecheck();
  console.log(`\n▶ Your tests: ${tests}`);
  const real = runTests([tests]);
  if (real.failed > 0) stop(`${real.failed} failing: your tests must pass on your code`);
  if (real.passed === 0) stop(`No tests yet (${real.todo} to do): turn the it.todo lines into tests, one at a time`);
  const missing = task.ids.filter((id) => !real.tests.some((t) => t.status === "passed" && t.name.includes(`[${id}]`)));
  if (missing.length) stop(`No passing test for ${missing.join(", ")} yet (${real.todo} still todo)`);
  ok(`${real.passed} passing, every criterion has a test`);
  if (isSolution) {
    console.log("\n(The acceptance check is for your own code in tasks/: skipped for the solution)");
  } else {
    console.log("\n▶ The acceptance check, on your code");
    const check = runTests([path.join(folder, task.check)], { quiet: true });
    if (check.failed > 0) {
      runTests([path.join(folder, task.check)]);
      stop("Your code doesn't meet the acceptance check above: a rule your tests missed?");
    }
    ok(`${check.passed} acceptance examples pass`);
  }
  mutants([tests]);
}

if (task.type === "fix-tests") {
  const tests = path.join(folder, task.tests);
  typecheck();
  console.log(`\n▶ Your tests: ${tests}`);
  const real = runTests([tests]);
  if (real.failed > 0) stop(`${real.failed} failing`);
  ok(`${real.passed} passing`);
  console.log("\n▶ Any zone, any moment, any order");
  let flaky = 0;
  for (const zone of task.zones) {
    for (const now of task.moments) {
      for (const seed of task.seeds) {
        const r = runTests([tests], { env: { TZ: zone, GRADER_NOW: now }, shuffle: seed, quiet: true });
        const failing = r.tests.filter((t) => t.status === "failed").map((t) => t.name);
        if (r.failed > 0) flaky++;
        console.log(`${r.failed ? "  ✗" : "  ✓"} ${zone.padEnd(20)} ${now}  order ${seed}${failing.length ? `: ${failing.join("; ")}` : r.failed ? ": the file didn't run" : ""}`);
      }
    }
  }
  if (flaky) stop(`${flaky} run(s) failed: these tests depend on the time zone, the date or the order they run in`);
  ok("Same result in every zone, at every moment, in every order");
  mutants([tests]);
}

rmSync(tmp, { recursive: true, force: true });
console.log(`\n✓ ${folder} passes`);
