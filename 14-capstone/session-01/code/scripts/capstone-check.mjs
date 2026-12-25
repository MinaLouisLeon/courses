// The capstone's automatic checks: the ⚙ items of brief/REQUIREMENTS.md, on a student's ShopLite repository.
//
//   node capstone-check.mjs <path to ShopLite> [--base <tag or commit>] [--skip-tests] [--report <file.md>]
//
// --base       where the capstone started: by default the tag m9-quality, else v1.0.0 (Course 13's release)
// --skip-tests only the quick checks (Git, spec, docs, Docker): no lint, types, tests, coverage or trace
// --report     also writes the results as Markdown, to paste into the pull request or the release
//
// It only reads the repository and runs its own npm scripts; it changes nothing. Run `npm ci` in the repository and
// in api/ first. Exit code 0 when every check that ran passed.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

// ---- Arguments
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const repo = path.resolve(args.find((a, i) => !a.startsWith("--") && !["--base", "--report"].includes(args[i - 1])) ?? ".");
const skipTests = flag("--skip-tests");
const win = process.platform === "win32";

function run(command, commandArgs, { cwd = repo, timeout = 900_000 } = {}) {
  const r = spawnSync(command, commandArgs, { cwd, encoding: "utf8", shell: win, timeout, env: { ...process.env, CI: "true", FORCE_COLOR: "0" } });
  return { ok: r.status === 0, out: `${r.stdout ?? ""}${r.stderr ?? ""}`.trim() };
}
const git = (...a) => run("git", a);
const file = (...p) => path.join(repo, ...p);
const read = (...p) => (existsSync(file(...p)) ? readFileSync(file(...p), "utf8") : "");
const lastLine = (text) => text.split("\n").filter((l) => l.trim()).at(-1)?.trim() ?? "";

// ---- Results
const results = [];
function check(id, group, title, outcome) {
  const { ok, detail = "", skipped = false } = outcome;
  results.push({ id, group, title, ok, detail, skipped });
  const mark = skipped ? "–" : ok ? "✓" : "✗";
  console.log(`${mark} ${id.padEnd(3)} ${title}${detail ? `\n      ${detail}` : ""}`);
}
const pass = (detail = "") => ({ ok: true, detail });
const fail = (detail) => ({ ok: false, detail });
const skip = (detail) => ({ ok: true, skipped: true, detail });

if (!existsSync(repo) || !git("rev-parse", "--git-dir").ok) {
  console.error(`✗ ${repo} isn't a Git repository. Usage: node capstone-check.mjs <path to ShopLite> [--base <ref>] [--skip-tests]`);
  process.exit(2);
}
console.log(`Capstone checks for ${repo}\n`);

// ---- Workflow
console.log("Workflow and release");
const tags = git("tag", "--list").out.split("\n").filter(Boolean);
const base = option("--base") ?? ["m9-quality", "v1.0.0"].find((t) => tags.includes(t));
const baseOk = !!base && git("rev-parse", "--verify", "--quiet", `${base}^{commit}`).ok;
check("W1", "Workflow", `The capstone starts from ${base ?? "(no base found)"}`, baseOk ? pass() : fail("Tag your milestone 9 (m9-quality) or pass --base <tag or commit>"));

const range = baseOk ? `${base}..HEAD` : "HEAD";
const subjects = git("log", "--no-merges", "--format=%s", range).out.split("\n").filter(Boolean);
check("W2", "Workflow", `At least 8 commits since the start (${subjects.length})`, subjects.length >= 8 ? pass() : fail("Commit in small steps: one idea per commit"));

// Conventional Commits, the rules of Course 13's scripts/check-commits.mjs
const TYPES = "feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert";
const conventional = new RegExp(`^(${TYPES})(\\([a-z0-9-]+\\))?!?: [a-z0-9].{0,70}[^.]$`);
const bad = subjects.filter((s) => !conventional.test(s) && !/^Revert "/.test(s) && !/^Merge /.test(s));
check("W3", "Workflow", "Every commit in Conventional Commits", bad.length === 0 ? pass() : fail(`${bad.length} don't: "${bad.slice(0, 3).join('", "')}"`));

const semver = (t) => t.match(/^v(\d+)\.(\d+)\.(\d+)$/)?.slice(1).map(Number);
const newer = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
const baseVersion = base ? semver(base) : undefined;
const releases = tags
  .filter((t) => semver(t) && git("merge-base", "--is-ancestor", t, "HEAD").ok)
  .filter((t) => !baseOk || !git("merge-base", "--is-ancestor", t, base).ok) // made after the start
  .filter((t) => !baseVersion || newer(semver(t), baseVersion) > 0)
  .sort((a, b) => newer(semver(b), semver(a)));
const release = releases[0];
const annotated = release && git("cat-file", "-t", release).out === "tag";
check("W4", "Workflow", `A release tag after the start${release ? ` (${release})` : ""}`,
  !release ? fail('git tag -a v1.1.0 -m "…" on main, then git push origin v1.1.0') : annotated ? pass() : fail(`${release} is a lightweight tag: recreate it with git tag -a`));

const changelog = read("CHANGELOG.md");
const version = release?.slice(1);
const inChangelog = !!version && new RegExp(`^##\\s*\\[?v?${version.replaceAll(".", "\\.")}\\]?`, "m").test(changelog);
check("W5", "Workflow", "CHANGELOG.md has a section for the release", inChangelog ? pass() : fail(`Add "## v${version ?? "1.1.0"}" with what changed for users`));

const dirty = git("status", "--porcelain").out;
check("W6", "Workflow", "Nothing uncommitted", dirty === "" ? pass() : fail(`${dirty.split("\n").length} changed or untracked file(s)`));

// ---- Spec
console.log("\nSpec");
const added = baseOk
  ? git("diff", "--name-only", "--diff-filter=A", base, "HEAD", "--", "docs/requirements/").out.split("\n").filter((f) => f.endsWith(".md"))
  : [];
check("S1", "Spec", `A new spec in docs/requirements/${added.length ? ` (${added.join(", ")})` : ""}`, added.length ? pass() : fail("Add docs/requirements/<feature>.md (template: templates/FEATURE-SPEC.md)"));

const checker = file("scripts", "check-docs.mjs");
for (const spec of added) {
  const result = existsSync(checker) ? run("node", [checker, spec]) : { ok: false, out: "scripts/check-docs.mjs is missing (Course 12)" };
  check("S2", "Spec", `${spec} passes check-docs`, result.ok ? pass() : fail(lastLine(result.out)));
  const text = read(spec);
  const criteria = [...text.matchAll(/^### ([A-Z]{2,5}-\d+)\b/gm)].map((m) => m[1]).filter((id) => !/^(US|UC|BR|NFR)-/.test(id));
  const useCase = /^### UC-\d+/m.test(text) && text.includes("**Exceptions**") && text.includes("**Alternative flows**");
  check("S3", "Spec", `${spec}: 8+ criteria (${criteria.length}) and a full use case`,
    criteria.length >= 8 && useCase ? pass() : fail(criteria.length < 8 ? "Write at least 8 acceptance criteria" : "The use case needs alternative flows and exceptions"));
}

const readme = read("README.md");
const named = added.some((spec) => readme.includes(path.basename(spec)));
check("S4", "Spec", "The README names the new spec", named ? pass() : fail(`Say what the feature is and link ${added[0] ?? "its spec"}`));

// ---- API documentation
console.log("\nAPI");
const changed = baseOk ? git("diff", "--name-only", base, "HEAD").out.split("\n") : [];
const routesChanged = changed.some((f) => f.startsWith("api/src/routes/"));
const openapiChanged = changed.some((f) => f.endsWith("openapi.yaml"));
check("A1", "API", "openapi.yaml describes the changed routes",
  !routesChanged ? skip("No route changed in api/src/routes") : openapiChanged ? pass() : fail("Routes changed but api/src/docs/openapi.yaml didn't"));

// Coverage thresholds: every number in the "thresholds" block must be at least what it was at the start
function thresholds(text) {
  const block = text.match(/thresholds\s*:\s*\{([^}]*)\}/)?.[1] ?? "";
  return Object.fromEntries([...block.matchAll(/(\w+)\s*:\s*(\d+(?:\.\d+)?)/g)].map((m) => [m[1], Number(m[2])]));
}
const lowered = [];
for (const config of ["vite.config.ts", "api/vitest.config.ts"]) {
  if (!baseOk || !existsSync(file(config))) continue;
  const before = thresholds(git("show", `${base}:${config}`).out);
  const now = thresholds(read(config));
  for (const [key, value] of Object.entries(before)) if ((now[key] ?? 0) < value) lowered.push(`${config} ${key} ${value} → ${now[key] ?? "removed"}`);
}
check("Q1", "Quality", "Coverage thresholds not lowered", lowered.length === 0 ? pass() : fail(lowered.join("; ")));

// ---- Lint, types, tests, trace
console.log("\nLint, types, tests and traceability");
const scripts = (dir) => JSON.parse(read(dir, "package.json") || "{}").scripts ?? {};
const shop = scripts(".");
const api = scripts("api");
const npm = (script, cwd = repo) => run("npm", ["run", "--silent", script], { cwd });

if (skipTests) {
  for (const [id, title] of [["Q2", "The shop's lint and types"], ["Q3", "npm run ci"], ["Q4", "The API's lint, types and tests"], ["Q5", "npm run trace covers every spec"]])
    check(id, "Quality", title, skip("--skip-tests"));
} else if (!existsSync(file("node_modules")) || !existsSync(file("api", "node_modules"))) {
  for (const [id, title] of [["Q2", "The shop's lint and types"], ["Q3", "npm run ci"], ["Q4", "The API's lint, types and tests"], ["Q5", "npm run trace covers every spec"]])
    check(id, "Quality", title, fail("Run npm ci in the repository and in api/ first"));
} else {
  const lint = npm("lint");
  const types = shop.typecheck ? npm("typecheck") : { ok: true };
  check("Q2", "Quality", "The shop's lint and types", lint.ok && types.ok ? pass() : fail(lastLine((lint.ok ? types : lint).out)));

  const ci = shop.ci ? npm("ci") : { ok: false, out: 'Add a "ci" script (Course 12)' };
  check("Q3", "Quality", "npm run ci", ci.ok ? pass() : fail(lastLine(ci.out)));

  const apiSteps = ["lint", api.check ? "check" : null, "test"].filter(Boolean).map((s) => [s, npm(s, file("api"))]);
  const apiFail = apiSteps.find(([, r]) => !r.ok);
  check("Q4", "Quality", "The API's lint, types and tests", apiFail ? fail(`npm run ${apiFail[0]}: ${lastLine(apiFail[1].out)}`) : pass());

  // Course 12's trace takes one spec; the capstone reference's takes several. Run what the repository has.
  const traceScript = file("scripts", "trace.mjs");
  const specs = ["docs/requirements/checkout.md", ...added].filter((s) => existsSync(file(s)));
  let trace;
  if (!existsSync(traceScript)) trace = { ok: false, out: "scripts/trace.mjs is missing (Course 12)" };
  else if (readFileSync(traceScript, "utf8").includes("more specs")) trace = run("node", [traceScript, ...specs]);
  else {
    const each = specs.map((s) => run("node", [traceScript, s]));
    trace = each.find((r) => !r.ok) ?? { ok: true, out: each.map((r) => lastLine(r.out)).join("; ") };
  }
  check("Q5", "Quality", `npm run trace covers every spec (${specs.length})`, trace.ok ? pass(lastLine(trace.out)) : fail(lastLine(trace.out)));
}

// ---- Docker
console.log("\nOperations");
const hasCompose = run("docker", ["compose", "version"], { timeout: 60_000 }).ok;
const docker = hasCompose ? run("docker", ["compose", "config", "--quiet"], { timeout: 60_000 }) : null;
const envHint = docker && /\.env.*not found|not found.*\.env/i.test(docker.out) ? " (cp api/.env.example api/.env first)" : "";
check("O1", "Operations", "docker compose config is valid",
  !docker ? skip("Docker Compose isn't installed here") : docker.ok ? pass() : fail(`${lastLine(docker.out)}${envHint}`));

// ---- Summary and gates
const ran = results.filter((r) => !r.skipped);
const failed = ran.filter((r) => !r.ok);
const gate = (id) => results.find((r) => r.id === id);
const gates = [
  ["Q5", "Tests and traceability at most Needs work"],
  ["Q3", "Code quality and workflow at most Needs work"],
  ["Q1", "Tests and traceability is Missing (thresholds lowered)"],
].filter(([id]) => gate(id) && !gate(id).skipped && !gate(id).ok);

console.log(`\n${ran.length - failed.length} of ${ran.length} checks passed${results.length > ran.length ? ` (${results.length - ran.length} skipped)` : ""}`);
for (const [id, effect] of gates) console.log(`  gate ${id}: ${effect} (RUBRIC.md)`);

const report = option("--report");
if (report) {
  const rows = results.map((r) => `| ${r.skipped ? "–" : r.ok ? "✓" : "✗"} | ${r.id} | ${r.title} | ${r.detail.replaceAll("|", "\\|")} |`);
  writeFileSync(
    path.resolve(report),
    [
      "# Capstone checks",
      "",
      `\`node capstone-check.mjs\` at ${git("rev-parse", "--short", "HEAD").out}${release ? ` (${release})` : ""}, from ${base ?? "?"}.`,
      "",
      "| | ID | Check | Detail |",
      "|---|---|---|---|",
      ...rows,
      "",
      `**${ran.length - failed.length} of ${ran.length} passed.**${gates.length ? ` Gates: ${gates.map(([id, e]) => `${id} (${e})`).join("; ")}.` : ""}`,
      "",
    ].join("\n"),
  );
  console.log(`Written: ${report}`);
}
process.exit(failed.length === 0 ? 0 : 1);
