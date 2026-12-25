// node scripts/check-remotes.mjs <path to your ShopLite repository>
// Task 01's check: your computer has an SSH key, the repository has a GitHub remote and a GitLab remote, and GitLab
// has the same main as GitHub. Run it on your own computer (it reads ~/.ssh and talks to GitHub and GitLab).
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

const repo = path.resolve(process.argv[2] ?? ".");
const git = (...args) => {
  const r = spawnSync("git", args, { cwd: repo, encoding: "utf8", env: { ...process.env, GIT_TERMINAL_PROMPT: "0" }, timeout: 60_000 });
  return { ok: r.status === 0, out: (r.stdout ?? "").trim(), err: (r.stderr ?? "").trim() };
};
let failed = 0;
const pass = (ok, text, hint = "") => {
  if (!ok) failed++;
  console.log(`${ok ? "✓" : "✗"} ${text}${!ok && hint ? `\n    → ${hint}` : ""}`);
  return ok;
};

const sshDir = path.join(homedir(), ".ssh");
const keys = existsSync(sshDir) ? readdirSync(sshDir).filter((f) => f.endsWith(".pub")) : [];
pass(keys.length > 0, `An SSH key pair in ${sshDir}${keys.length ? ` (${keys.join(", ")})` : ""}`, 'ssh-keygen -t ed25519 -C "you@example.com"');
pass(keys.some((k) => /ed25519/.test(k)), "…of the modern ed25519 type", "RSA keys still work, but ed25519 is shorter and faster");

if (!pass(git("rev-parse", "--git-dir").ok, `${repo} is a Git repository`, "pass the path to your ShopLite repository")) process.exit(1);
const remotes = Object.fromEntries(
  git("remote", "-v").out.split("\n").filter((l) => l.endsWith("(push)")).map((l) => l.split(/\s+/).slice(0, 2)),
);
const github = Object.entries(remotes).find(([, url]) => /github\.com/.test(url));
const gitlab = Object.entries(remotes).find(([, url]) => /gitlab/.test(url));
pass(Boolean(github), `A GitHub remote${github ? `: ${github[0]} → ${github[1]}` : ""}`, "git remote add origin git@github.com:<you>/shoplite.git");
if (pass(Boolean(gitlab), `A GitLab remote${gitlab ? `: ${gitlab[0]} → ${gitlab[1]}` : ""}`, "git remote add gitlab git@gitlab.com:<you>/shoplite.git")) {
  pass(/^(git@|ssh:\/\/)/.test(gitlab[1]), "…over SSH (no password prompts)", `git remote set-url ${gitlab[0]} git@gitlab.com:<you>/shoplite.git`);
  const fetched = git("fetch", gitlab[0]);
  if (pass(fetched.ok, `GitLab answers (git fetch ${gitlab[0]})`, fetched.err.split("\n")[0] + " → ssh -T git@gitlab.com, and check the key is added in GitLab: Preferences → SSH keys")) {
    const local = git("rev-parse", "main").out;
    pass(git("rev-parse", `${gitlab[0]}/main`).out === local, `GitLab's main is the same commit as your main (${local.slice(0, 7)})`, `git push ${gitlab[0]} main`);
  }
}
if (github) {
  git("fetch", github[0]);
  pass(git("rev-parse", `${github[0]}/main`).out === git("rev-parse", "main").out, "GitHub's main is the same commit too", `git push ${github[0]} main`);
}
console.log(failed ? `\n✗ ${failed} to fix` : "\n✓ Task 01 done: one repository, two hosts");
process.exit(failed ? 1 : 0);
