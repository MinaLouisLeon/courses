// Checks capstone-check.mjs itself, on two repositories made from the course's ShopLite (the reference build):
//   good: milestone 9 tagged, then the coupons feature in Conventional Commits, CHANGELOG, an annotated release tag
//   bad:  one commit called "update", a lightweight tag, a lowered coverage threshold, no spec, an untracked file
// Uses --skip-tests, so it needs only Git and Node (no npm install).    node scripts/selftest.mjs
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync, appendFileSync, mkdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const shoplite = path.resolve(here, "../../../../shoplite");
const checkScript = path.join(here, "capstone-check.mjs");
if (!existsSync(path.join(shoplite, "docs/requirements/coupons.md"))) {
  console.error(`✗ The reference ShopLite (v1.0.0) isn't at ${shoplite}`);
  process.exit(2);
}

const env = { ...process.env, GIT_AUTHOR_NAME: "Salma", GIT_AUTHOR_EMAIL: "salma@example.com", GIT_COMMITTER_NAME: "Salma", GIT_COMMITTER_EMAIL: "salma@example.com" };
const sh = (cwd, cmd, ...args) => {
  const r = spawnSync(cmd, args, { cwd, encoding: "utf8", env });
  if (r.status !== 0) throw new Error(`${cmd} ${args.join(" ")}: ${r.stderr}`);
  return r.stdout.trim();
};
const tmp = mkdtempSync(path.join(os.tmpdir(), "capstone-selftest-"));
const skipDirs = new Set(["node_modules", "coverage", "reports", "dist"]);
const copy = (to) => cpSync(shoplite, to, { recursive: true, filter: (src) => !skipDirs.has(path.basename(src)) && !src.endsWith(`api${path.sep}.env`) });

// ---- The good repository
const good = path.join(tmp, "good");
copy(good);
const hold = path.join(tmp, "hold");
mkdirSync(hold);
const f = (...p) => path.join(good, ...p);
renameSync(f("docs/requirements/coupons.md"), path.join(hold, "coupons.md"));
renameSync(f("api/src/routes/coupons.ts"), path.join(hold, "coupons.ts"));
for (const name of ["api/src/docs/openapi.yaml", "README.md", "CHANGELOG.md"]) cpSync(f(name), path.join(hold, path.basename(name)));
const edit = (name, change) => writeFileSync(f(name), change(readFileSync(f(name), "utf8")));
edit("api/src/docs/openapi.yaml", (s) => s.replace(/ {2}- name: Coupons\n.*\n/, ""));
edit("README.md", (s) => s.replaceAll("`docs/requirements/coupons.md`", "the coupons spec"));
edit("CHANGELOG.md", (s) => s.slice(0, s.indexOf("## v1.0.0")) + s.slice(s.indexOf("## m9-quality")));
appendFileSync(f(".gitignore"), "\nnode_modules/\ncoverage/\nreports/\ndist/\n.env\n");
sh(good, "git", "init", "-q", "-b", "main");
sh(good, "git", "add", "-A");
sh(good, "git", "commit", "-qm", "chore: milestone 9");
sh(good, "git", "tag", "-a", "m9-quality", "-m", "Milestone 9");
const steps = [
  ["docs(requirements): specify coupons the admin manages", () => cpSync(path.join(hold, "coupons.md"), f("docs/requirements/coupons.md"))],
  ["feat(api): let admins manage coupons", () => cpSync(path.join(hold, "coupons.ts"), f("api/src/routes/coupons.ts"))],
  ["docs(api): describe the coupon routes in openapi", () => cpSync(path.join(hold, "openapi.yaml"), f("api/src/docs/openapi.yaml"))],
  ["feat(api): redeem coupons atomically with orders", () => appendFileSync(f("api/src/services/coupons.ts"), "\n")],
  ["test(api): cover the coupon criteria", () => appendFileSync(f("api/test/coupons.test.ts"), "\n")],
  ["feat(admin): manage coupons in store admin", () => appendFileSync(f("src/features/admin/CouponsAdmin.tsx"), "\n")],
  ["test(shop): cover coupons at checkout", () => appendFileSync(f("src/features/checkout/coupon.test.tsx"), "\n")],
  ["docs: link the coupons spec from the readme", () => cpSync(path.join(hold, "README.md"), f("README.md"))],
  ["chore(release): v1.0.0", () => cpSync(path.join(hold, "CHANGELOG.md"), f("CHANGELOG.md"))],
];
for (const [message, change] of steps) {
  change();
  sh(good, "git", "add", "-A");
  sh(good, "git", "commit", "-qm", message);
}
sh(good, "git", "tag", "-a", "v1.0.0", "-m", "v1.0.0");
cpSync(f("api/.env.example"), f("api/.env")); // ignored by Git; Compose needs it

// ---- The bad repository: a clone of the good one, reset to milestone 9
const bad = path.join(tmp, "bad");
sh(tmp, "git", "clone", "-q", good, bad);
sh(bad, "git", "reset", "-q", "--hard", "m9-quality");
sh(bad, "git", "tag", "-d", "v1.0.0");
const vite = path.join(bad, "vite.config.ts");
writeFileSync(vite, readFileSync(vite, "utf8").replace(/statements: *\d+/, "statements: 50"));
sh(bad, "git", "commit", "-qam", "update");
sh(bad, "git", "tag", "v1.1.0");
writeFileSync(path.join(bad, "notes.txt"), "to do\n");

// ---- Run the checker on both
function results(repo) {
  const r = spawnSync(process.execPath, [checkScript, repo, "--skip-tests"], { encoding: "utf8" });
  const marks = Object.fromEntries([...r.stdout.matchAll(/^([✓✗–]) (\w\d)\b/gm)].map((m) => [m[2], m[1]]));
  return { status: r.status, marks, out: r.stdout };
}
let failures = 0;
const expect = (label, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${label}`);
  if (!ok) failures++;
};

const g = results(good);
const dockerSkipped = g.marks.O1 === "–";
expect("good: every check that ran passes", g.status === 0 && !Object.values(g.marks).includes("✗"));
expect("good: W1–W6, S1–S4, A1 and Q1 pass", ["W1", "W2", "W3", "W4", "W5", "W6", "S1", "S2", "S3", "S4", "A1", "Q1"].every((id) => g.marks[id] === "✓"));
expect(`good: Docker Compose config ${dockerSkipped ? "skipped (no Docker here)" : "passes"}`, dockerSkipped || g.marks.O1 === "✓");

const b = results(bad);
expect("bad: exits with a failure", b.status === 1);
for (const [id, what] of [["W2", "too few commits"], ["W3", '"update" isn\'t a Conventional Commit'], ["W4", "lightweight tag"], ["W5", "no CHANGELOG section"], ["W6", "untracked file"], ["S1", "no new spec"], ["Q1", "threshold lowered 85 → 50"]])
  expect(`bad: ${id} fails (${what})`, b.marks[id] === "✗");
expect("bad: names the rubric gate for lowered thresholds", b.out.includes("gate Q1"));

rmSync(tmp, { recursive: true, force: true });
console.log(failures === 0 ? "\n✓ capstone-check.mjs finds what it should, and nothing else" : `\n✗ ${failures} expectation(s) failed`);
process.exit(failures === 0 ? 0 : 1);
