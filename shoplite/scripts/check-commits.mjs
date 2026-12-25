// node scripts/check-commits.mjs [range]      e.g.  node scripts/check-commits.mjs origin/main..HEAD
// Checks that every commit in the range follows Conventional Commits (CONTRIBUTING.md):
//   type(scope)!: summary      type: feat fix docs style refactor perf test build ci chore revert
// Merge commits and Git's own "Revert …" messages are allowed. CI runs this on every pull request.
import { spawnSync } from "node:child_process";

const range = process.argv[2] ?? "origin/main..HEAD";
const TYPES = ["feat", "fix", "docs", "style", "refactor", "perf", "test", "build", "ci", "chore", "revert"];
const HEADER = new RegExp(`^(${TYPES.join("|")})(\\([a-z0-9-]+\\))?!?: \\S.*$`);

const log = spawnSync("git", ["log", "--no-merges", "--format=%h%x00%s%x00%b%x1e", range], { encoding: "utf8" });
if (log.status !== 0) {
  console.error(`✗ git log ${range} failed:\n${log.stderr}`);
  process.exit(2);
}
const commits = log.stdout.split("\x1e").map((c) => c.trim()).filter(Boolean).map((c) => {
  const [hash, subject, body = ""] = c.split("\x00");
  return { hash, subject, body: body.trim() };
});

const problems = [];
for (const { hash, subject, body } of commits) {
  if (/^Revert ".*"$/.test(subject)) continue; // git revert's default message
  const why = [];
  if (!HEADER.test(subject)) why.push(`start with a type: ${TYPES.slice(0, 6).join(", ")}…, e.g. "feat(cart): add the wishlist count"`);
  if (subject.length > 72) why.push(`keep the first line to 72 characters (it has ${subject.length})`);
  if (/\.$/.test(subject)) why.push("no full stop at the end of the first line");
  if (/^[a-z]+(\([^)]*\))?!?: [A-Z][a-z]/.test(subject) && !/^[a-z]+(\([^)]*\))?!?: [A-Z]{2,}/.test(subject)) why.push('start the summary in lower case ("add", not "Add")');
  if (/^[a-z]+(\([^)]*\))?!?: (added|fixed|updated|changed|removed)\b/i.test(subject)) why.push('use the imperative: "add", not "added"');
  if (subject.includes("!:") && !/BREAKING CHANGE:/.test(body)) why.push('a "!" needs a "BREAKING CHANGE:" footer explaining it');
  if (why.length) problems.push(`${hash} ${subject}\n    → ${why.join("\n    → ")}`);
}

console.log(`${commits.length} commit(s) in ${range}`);
if (problems.length) {
  console.log(problems.map((p) => `✗ ${p}`).join("\n"));
  console.log(`\n✗ ${problems.length} commit message(s) to fix: git rebase -i, then "reword" them (see CONTRIBUTING.md)`);
  process.exit(1);
}
console.log("✓ Every commit message follows Conventional Commits");
