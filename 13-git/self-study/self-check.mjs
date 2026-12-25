// The self-study check: node self-check.mjs <path to your git-practice repository>
// Reads your repository and your Git setup, and lists what's done. Changes nothing.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const repo = path.resolve(process.argv[2] ?? ".");
const git = (...args) => {
  const r = spawnSync("git", args, { cwd: existsSync(repo) ? repo : undefined, encoding: "utf8", env: { ...process.env, GIT_TERMINAL_PROMPT: "0" }, timeout: 60_000 });
  return { ok: r.status === 0, out: (r.stdout ?? "").trim() };
};
let done = 0;
let total = 0;
const step = (n, ok, text, hint) => {
  total++;
  if (ok) done++;
  console.log(`${ok ? "✓" : "✗"} ${String(n).padStart(2)}. ${text}${!ok && hint ? `\n      → ${hint}` : ""}`);
};

console.log("Part 1: install and configure");
const version = git("--version").out.match(/(\d+)\.(\d+)/);
step(1, version && (+version[1] > 2 || +version[2] >= 28), `Git is installed${version ? ` (${version[0]})` : ""}`, "https://git-scm.com, or winget install Git.Git");
step(2, git("config", "--global", "user.name").out !== "" && git("config", "--global", "user.email").out.includes("@"), "Your name and email are configured", 'git config --global user.name "…" and user.email "…"');
step(3, git("config", "--global", "init.defaultBranch").out === "main", "New repositories start on main", "git config --global init.defaultBranch main");

console.log("\nPart 2: a repository on GitHub");
const isRepo = existsSync(repo) && git("rev-parse", "--git-dir").ok;
step(4, isRepo, `${repo} is a Git repository`, "pass the path to your git-practice folder");
if (!isRepo) process.exit(1);
const url = git("remote", "get-url", "origin").out;
step(5, /github\.com/.test(url), `origin is on GitHub${url ? ` (${url})` : ""}`, "gh repo create git-practice --public --source=. --push, or git remote add origin …");
const files = git("ls-files").out.split("\n");
step(6, files.includes("README.md") && files.includes(".gitignore"), "README.md and .gitignore are committed");
const count = Number(git("rev-list", "--count", "HEAD").out || 0);
step(7, count >= 8, `At least 8 commits (${count})`, "commit in small steps");
const subjects = git("log", "--format=%s").out.split("\n");
step(8, subjects.every((s) => s.length >= 10 && !/^(update|fix|wip|changes?)\.?$/i.test(s)), "Every message says what changed", "git rebase -i to reword old ones, on your own repository");

console.log("\nPart 3: branches, a pull request, a conflict");
git("fetch", "--prune", "--tags", "origin");
step(9, git("rev-list", "--merges", "HEAD").out !== "", "History has a merge commit (a merged pull request or a resolved conflict)", "merge a pull request with 'Create a merge commit', or resolve the conflict exercise");
const remoteBranches = git("branch", "-r").out.split("\n").map((b) => b.trim()).filter((b) => b && !b.includes("->") && b !== "origin/main");
step(10, remoteBranches.length === 0, "Merged branches are deleted on GitHub", `git push origin --delete ${remoteBranches[0]?.replace("origin/", "") ?? "<branch>"}`);
step(11, !/^(<{7}|>{7})/m.test(git("grep", "-n", "-E", "^(<{7}|>{7})").out), "No conflict markers left in the files");

console.log("\nPart 4: undo and release");
step(12, subjects.some((s) => /^Revert "/.test(s)), "A pushed commit was undone with git revert", "git revert <commit>, then git push");
step(13, git("cat-file", "-t", "v1.0.0").out === "tag", "An annotated tag v1.0.0", 'git tag -a v1.0.0 -m "…"');
step(14, git("ls-remote", "--tags", "origin", "v1.0.0").out !== "", "The tag is on GitHub", "git push origin v1.0.0");
step(15, git("rev-parse", "main").out === git("rev-parse", "origin/main").out, "Your main and GitHub's main are the same commit", "git push (or git pull)");
step(16, git("status", "--porcelain").out === "", "Nothing uncommitted");

console.log(`\n${done} of ${total} done${done === total ? ": the self-study is complete" : ""}`);
process.exit(done === total ? 0 : 1);
