// Git katas: practice repositories in a known state, and a checker for each.
//
//   node scripts/kata.mjs list
//   node scripts/kata.mjs start 03-merge-conflict     creates sandbox/03-merge-conflict (and a pretend GitHub remote)
//   node scripts/kata.mjs check 03-merge-conflict     checks what you did
//   node scripts/kata.mjs reset 03-merge-conflict     deletes the sandbox, so you can start again
//
// Each kata's README (katas/<name>/README.md) says what to do. Work in the sandbox folder with git, as you would in
// a real project. Needs Git 2.28 or newer and Node.js 22.18 or newer, on Windows, macOS or Linux.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const sandbox = path.join(root, "sandbox");

// ---------------------------------------------------------------- helpers
let clock = Date.parse("2026-11-01T09:00:00Z");
const people = {
  salma: ["Salma Adel", "salma@shoplite.test"],
  omar: ["Omar Nabil", "omar@shoplite.test"],
  mona: ["Mona Fathy", "mona@shoplite.test"],
};

/** Runs git in a folder. As someone (for the scenario's history), or as the student when who is undefined. */
export function git(cwd, args, { who, input, allowFail = false } = {}) {
  const env = { ...process.env, GIT_TERMINAL_PROMPT: "0", GIT_EDITOR: "true", GIT_MERGE_AUTOEDIT: "no" };
  if (who) {
    clock += 3_600_000 * 7; // seven hours between the team's commits
    const date = new Date(clock).toISOString();
    Object.assign(env, {
      GIT_AUTHOR_NAME: people[who][0], GIT_AUTHOR_EMAIL: people[who][1], GIT_AUTHOR_DATE: date,
      GIT_COMMITTER_NAME: people[who][0], GIT_COMMITTER_EMAIL: people[who][1], GIT_COMMITTER_DATE: date,
    });
  }
  const r = spawnSync("git", ["-c", "core.autocrlf=false", "-c", "init.defaultBranch=main", "-c", "commit.gpgsign=false", "-c", "tag.gpgsign=false", ...args], { cwd, env, input, encoding: "utf8" });
  if (r.error) throw new Error("Git isn't installed, or isn't on the PATH: install it from https://git-scm.com and open a new terminal");
  if (r.status !== 0 && !allowFail) throw new Error(`git ${args.join(" ")} failed in ${cwd}:\n${r.stderr}`);
  return { ok: r.status === 0, out: r.stdout.trim(), err: r.stderr.trim() };
}

function write(dir, files) {
  for (const [name, text] of Object.entries(files)) {
    const file = path.join(dir, name);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, text);
  }
}

/** One commit by someone: write files (null deletes), stage everything, commit. */
function commit(dir, who, message, files = {}) {
  for (const [name, text] of Object.entries(files)) {
    if (text === null) rmSync(path.join(dir, name), { force: true });
  }
  write(dir, Object.fromEntries(Object.entries(files).filter(([, t]) => t !== null)));
  git(dir, ["add", "-A"]);
  git(dir, ["commit", "-q", "-m", message], { who });
  return git(dir, ["rev-parse", "HEAD"]).out;
}

function newRepo(dir) {
  mkdirSync(dir, { recursive: true });
  git(dir, ["init", "-q", "-b", "main"]);
}

/** A bare repository standing in for GitHub, and a clone of it. */
function remotePair(name) {
  const origin = path.join(sandbox, `${name}-github.git`);
  git(sandbox, ["init", "-q", "--bare", "-b", "main", origin]);
  return origin;
}

// The delivery rules, as they grow through the katas' histories
const deliveryJs = ({ near = 60, far = 85, freeFrom = 1000, freeShip = false, coupon = false } = {}) =>
  [
    "// ShopLite delivery rules",
    `export const NEAR_FEE = ${near};`,
    `export const FAR_FEE = ${far};`,
    `export const FREE_FROM = ${freeFrom};`,
    'const NEAR = ["Cairo", "Giza", "Alexandria"];',
    "",
    "export function deliveryFee(governorate, subtotal, code = \"\") {",
    freeShip ? '  if (code === "FREESHIP") return 0;' : null,
    "  if (subtotal >= FREE_FROM) return 0;",
    "  return NEAR.includes(governorate) ? NEAR_FEE : FAR_FEE;",
    "}",
    coupon ? "\nexport const couponDiscount = (code, subtotal) => (code === \"WELCOME10\" ? Math.round(subtotal * 0.1) : 0);" : null,
    "",
  ]
    .filter((l) => l !== null)
    .join("\n");

// ---------------------------------------------------------------- checks
const results = [];
const pass = (ok, text, hint = "") => {
  results.push(ok);
  console.log(`${ok ? "✓" : "✗"} ${text}${!ok && hint ? `\n    → ${hint}` : ""}`);
  return ok;
};
const isRepo = (dir) => existsSync(path.join(dir, ".git")) && git(dir, ["rev-parse", "--git-dir"], { allowFail: true }).ok;
const clean = (dir) => git(dir, ["status", "--porcelain"]).out === "";
const subjects = (dir, range) => git(dir, ["log", "--format=%s", range], { allowFail: true }).out.split("\n").filter(Boolean);
const tracked = (dir) => git(dir, ["ls-files"]).out.split("\n").filter(Boolean);
const ancestor = (dir, a, b) => git(dir, ["merge-base", "--is-ancestor", a, b], { allowFail: true }).ok;

// ---------------------------------------------------------------- katas
export const KATAS = {
  "01-first-repo": {
    title: "Your first repository: init, ignore, commit",
    start(dir) {
      write(dir, {
        "index.html": "<!doctype html>\n<title>ShopLite</title>\n<h1>ShopLite</h1>\n",
        "package.json": '{\n  "name": "shoplite-mini",\n  "private": true,\n  "type": "module"\n}\n',
        "src/delivery.js": deliveryJs(),
        "node_modules/left-pad/index.js": "module.exports = (s) => s;\n",
        ".env": "PAYMOB_SECRET=sk_test_do_not_commit_me\n",
      });
    },
    check(dir) {
      if (!pass(isRepo(dir), "The folder is a Git repository", "git init")) return;
      const branch = git(dir, ["branch", "--show-current"]).out;
      pass(branch === "main", `The branch is main (it's ${branch || "none"})`, "git branch -m main");
      const log = git(dir, ["log", "--format=%an|%ae|%s"], { allowFail: true }).out.split("\n").filter(Boolean);
      pass(log.length >= 2, `At least 2 commits (${log.length})`, "commit in small steps: the project first, then a README");
      const authors = log.map((l) => l.split("|"));
      pass(authors.length > 0 && authors.every(([n, e]) => n && !/your name/i.test(n) && /@/.test(e)), "Commits carry your name and email", 'git config --global user.name "…" and user.email "…"');
      const files = tracked(dir);
      pass(files.includes(".gitignore"), ".gitignore is committed");
      const ignore = existsSync(path.join(dir, ".gitignore")) ? readFileSync(path.join(dir, ".gitignore"), "utf8") : "";
      pass(/node_modules/.test(ignore) && /^\.env/m.test(ignore), ".gitignore lists node_modules and .env");
      pass(!files.some((f) => f.startsWith("node_modules/")), "node_modules isn't committed", "git rm -r --cached node_modules");
      pass(!files.includes(".env"), ".env (a secret) isn't committed", "git rm --cached .env");
      pass(files.includes("README.md"), "A README.md is committed");
      pass(authors.every(([, , s]) => s.length >= 10 && s.length <= 72 && !/^(update|fix|changes|wip|commit|asdf)\.?$/i.test(s)), "Every message says what changed (10–72 characters)", "git commit --amend -m \"…\" for the last one");
      pass(clean(dir), "Nothing left uncommitted", "git status");
    },
    solve(dir) {
      git(dir, ["init", "-q", "-b", "main"]);
      git(dir, ["config", "user.name", "Student Name"]);
      git(dir, ["config", "user.email", "student@example.com"]);
      write(dir, { ".gitignore": "node_modules/\n.env\n" });
      git(dir, ["add", "."]);
      git(dir, ["commit", "-q", "-m", "Add the ShopLite starter: page, package and delivery rules"]);
      write(dir, { "README.md": "# ShopLite mini\n" });
      git(dir, ["add", "README.md"]);
      git(dir, ["commit", "-q", "-m", "Add a README"]);
    },
  },

  "02-history": {
    title: "Read the history: log, show, blame, bisect",
    start(dir) {
      newRepo(dir);
      const test = 'import { deliveryFee } from "./delivery.js";\nconst ok = deliveryFee("Cairo", 999) === 60 && deliveryFee("Aswan", 999) === 85 && deliveryFee("Aswan", 1000) === 0;\nconsole.log(ok ? "ok" : "FAILED");\nprocess.exit(ok ? 0 : 1);\n';
      commit(dir, "salma", "Add the delivery rules", { "delivery.js": deliveryJs({ near: 50, far: 70, freeFrom: 500 }), "test.mjs": test.replace("=== 60", "=== 50").replace("=== 85", "=== 70").replace('"Aswan", 1000', '"Aswan", 500'), "package.json": '{ "type": "module" }\n' });
      commit(dir, "omar", "Add the README", { "README.md": "# Delivery rules\n\nnode test.mjs checks them.\n" });
      commit(dir, "mona", "Raise delivery fees to 60 and 85 EGP", { "delivery.js": deliveryJs({ near: 60, far: 85, freeFrom: 500 }), "test.mjs": test.replace('"Aswan", 1000', '"Aswan", 500') });
      commit(dir, "salma", "Make delivery free from 1,000 EGP", { "delivery.js": deliveryJs({ freeFrom: 1000 }), "test.mjs": test });
      commit(dir, "omar", "Describe the fees in the README", { "README.md": "# Delivery rules\n\n60 EGP near the warehouse, 85 elsewhere, free from 1,000.\n\nnode test.mjs checks them.\n" });
      commit(dir, "mona", "Tidy the delivery comments", { "delivery.js": deliveryJs().replace("// ShopLite delivery rules", "// ShopLite delivery rules (BR-4)") });
      commit(dir, "omar", "Use a Set for the near governorates", { "delivery.js": deliveryJs().replace("// ShopLite delivery rules", "// ShopLite delivery rules (BR-4)").replace('const NEAR = ["Cairo", "Giza", "Alexandria"];', 'const NEAR = new Set(["Cairo", "Giza", "Alexandria"]);').replace("NEAR.includes(governorate)", "NEAR.has(governorate)").replace("subtotal >= FREE_FROM", "subtotal > FREE_FROM") });
      commit(dir, "salma", "Add Gharbia to the README examples", { "README.md": "# Delivery rules\n\n60 EGP near the warehouse, 85 elsewhere (Gharbia, Aswan…), free from 1,000.\n\nnode test.mjs checks them.\n" });
      commit(dir, "mona", "Add a CHANGELOG", { "CHANGELOG.md": "# Changelog\n\n- Delivery rules\n" });
      write(dir, {
        "ANSWERS.md": [
          "# Answers",
          "",
          "Write a commit's short hash (at least 7 characters) or a name after each colon.",
          "",
          "1. The commit that raised the fees to 60 and 85 EGP:",
          "2. Who wrote the line `export const FREE_FROM = 1000;` (as it is now):",
          "3. The first commit where `node test.mjs` fails (use git bisect):",
          "4. How many commits changed delivery.js:",
          "",
        ].join("\n"),
      });
    },
    check(dir) {
      if (!pass(isRepo(dir), "The kata repository exists", "node scripts/kata.mjs start 02-history")) return;
      const hashOf = (s) => git(dir, ["log", "--format=%H", "--fixed-strings", `--grep=${s}`, "main"]).out.split("\n")[0];
      const text = readFileSync(path.join(dir, "ANSWERS.md"), "utf8");
      const answer = (n) => (text.match(new RegExp(`^${n}\\. [^:]*:\\s*(.*)$`, "m"))?.[1] ?? "").replace(/[`*]/g, "").trim();
      const sameCommit = (given, full) => given.length >= 7 && full.startsWith(given.toLowerCase());
      pass(sameCommit(answer(1), hashOf("Raise delivery fees")), "1. The commit that raised the fees", "git log --oneline -- delivery.js, or git log -S \"NEAR_FEE = 60\"");
      pass(/salma/i.test(answer(2)), "2. Who wrote the FREE_FROM line", "git blame delivery.js");
      pass(sameCommit(answer(3), hashOf("Use a Set")), "3. The first failing commit", "git bisect start; git bisect bad; git bisect good <first commit>; then git bisect run node test.mjs");
      pass(answer(4) === "5", "4. How many commits changed delivery.js", "git log --oneline -- delivery.js");
      pass(git(dir, ["bisect", "log"], { allowFail: true }).ok === false, "Bisect is finished (git bisect reset)", "git bisect reset");
    },
    solve(dir) {
      const hash = (s) => git(dir, ["log", "--format=%h", "--fixed-strings", `--grep=${s}`]).out;
      const n = git(dir, ["log", "--oneline", "--", "delivery.js"]).out.split("\n").length;
      const first = git(dir, ["rev-list", "--max-parents=0", "HEAD"]).out;
      git(dir, ["bisect", "start", "HEAD", first]);
      git(dir, ["bisect", "run", "node", "test.mjs"]);
      const bad = git(dir, ["rev-parse", "--short", "refs/bisect/bad"]).out;
      git(dir, ["bisect", "reset"]);
      const t = readFileSync(path.join(dir, "ANSWERS.md"), "utf8");
      write(dir, {
        "ANSWERS.md": t
          .replace("60 and 85 EGP:", `60 and 85 EGP: ${hash("Raise delivery fees")}`)
          .replace("(as it is now):", "(as it is now): Salma Adel")
          .replace("(use git bisect):", `(use git bisect): ${bad}`)
          .replace("changed delivery.js:", `changed delivery.js: ${n}`),
      });
    },
  },

  "03-merge-conflict": {
    title: "Branches, merging and a conflict",
    start(dir) {
      newRepo(dir);
      const test = (checks) => `import { deliveryFee${checks.includes("coupon") ? ", couponDiscount" : ""} } from "./delivery.js";\nconst checks = [\n  deliveryFee("Cairo", 999) === 60,\n${checks.includes("ship") ? '  deliveryFee("Aswan", 500, "FREESHIP") === 0,\n' : ""}${checks.includes("coupon") ? '  couponDiscount("WELCOME10", 1055) === 106,\n' : ""}];\nconst ok = checks.every(Boolean);\nconsole.log(ok ? "ok" : "FAILED");\nprocess.exit(ok ? 0 : 1);\n`;
      commit(dir, "salma", "Add the delivery rules", { "delivery.js": deliveryJs(), "test.mjs": test(""), "package.json": '{ "type": "module" }\n' });
      git(dir, ["switch", "-q", "-c", "feature/freeship"]);
      commit(dir, "omar", "Make delivery free with FREESHIP", { "delivery.js": deliveryJs({ freeShip: true }), "test.mjs": test("ship") });
      git(dir, ["switch", "-q", "main"]);
      git(dir, ["switch", "-q", "-c", "feature/welcome10"]);
      commit(dir, "mona", "Add the WELCOME10 coupon", { "delivery.js": deliveryJs({ coupon: true }), "test.mjs": test("coupon") });
      git(dir, ["switch", "-q", "main"]);
      commit(dir, "salma", "Note the delivery policy in a README", { "README.md": "# ShopLite delivery\n" });
      write(dir, { "expected-test.mjs": test("ship coupon") });
      git(dir, ["add", "expected-test.mjs"]);
      git(dir, ["commit", "-q", "-m", "Add the combined test the release needs"], { who: "salma" });
    },
    check(dir) {
      if (!pass(isRepo(dir), "The kata repository exists")) return;
      pass(git(dir, ["branch", "--show-current"]).out === "main", "You're on main");
      const tipOf = (b) => git(dir, ["rev-parse", "--verify", "--quiet", b], { allowFail: true }).out;
      const shipCommit = git(dir, ["log", "--all", "--format=%H", "--fixed-strings", "--grep=Make delivery free with FREESHIP"]).out.split("\n")[0];
      const welcomeCommit = git(dir, ["log", "--all", "--format=%H", "--fixed-strings", "--grep=Add the WELCOME10 coupon"]).out.split("\n")[0];
      pass(ancestor(dir, shipCommit, "main") && ancestor(dir, welcomeCommit, "main"), "Both feature branches are merged into main", "git merge feature/freeship, then git merge feature/welcome10");
      const merges = git(dir, ["rev-list", "--merges", "main"]).out.split("\n").filter(Boolean);
      pass(merges.length >= 1, "main has a merge commit (the branches had diverged)");
      const code = readFileSync(path.join(dir, "delivery.js"), "utf8");
      pass(!/^(<{7}|={7}|>{7})/m.test(code), "No conflict markers left in delivery.js");
      const expected = path.join(dir, "expected-test.mjs");
      const run = spawnSync(process.execPath, [expected], { cwd: dir, encoding: "utf8" });
      pass(run.status === 0, "delivery.js keeps both features: node expected-test.mjs passes", (run.stdout + run.stderr).trim().split("\n")[0]);
      pass(!tipOf("feature/freeship") && !tipOf("feature/welcome10"), "The merged branches are deleted", "git branch -d feature/freeship feature/welcome10");
      pass(clean(dir), "Nothing left uncommitted (the merge is concluded)", "git add delivery.js test.mjs, then git commit");
    },
    solve(dir) {
      git(dir, ["merge", "-q", "--no-edit", "feature/freeship"]);
      git(dir, ["merge", "-q", "--no-edit", "feature/welcome10"], { allowFail: true });
      write(dir, { "delivery.js": deliveryJs({ freeShip: true, coupon: true }), "test.mjs": readFileSync(path.join(dir, "expected-test.mjs"), "utf8") });
      git(dir, ["add", "delivery.js", "test.mjs"]);
      git(dir, ["commit", "-q", "--no-edit"]);
      git(dir, ["branch", "-q", "-d", "feature/freeship", "feature/welcome10"]);
    },
  },

  "04-undo": {
    title: "Undo safely: amend, untrack a secret, revert what's pushed",
    start(dir, name) {
      const origin = remotePair(name);
      git(sandbox, ["clone", "-q", origin, dir], { allowFail: true });
      commit(dir, "salma", "Add the product page", { "product.html": "<h1>Glide M2 mouse</h1>\n<p class=price>350 EGP</p>\n", ".gitignore": "node_modules/\n" });
      commit(dir, "omar", "Show prices in US dollars", { "product.html": "<h1>Glide M2 mouse</h1>\n<p class=price>$7</p>\n" });
      commit(dir, "salma", "Add the delivery note", { "delivery.html": "<p>60 EGP in Cairo, Giza and Alexandria.</p>\n" });
      git(dir, ["push", "-q", "origin", "main"]);
      commit(dir, "salma", "Add the contact page", { "contact.html": "<h1>Contact us</h1>\n" });
      commit(dir, "salma", "wip", { "contact.html": "<h1>Contact us</h1>\n<form method=post><textarea name=message></textarea></form>\n", ".env": "SMTP_PASSWORD=hunter2-not-for-git\n" });
    },
    check(dir) {
      if (!pass(isRepo(dir), "The kata repository exists")) return;
      git(dir, ["fetch", "-q", "origin"]);
      const usd = git(dir, ["log", "--all", "--format=%H", "--fixed-strings", "--grep=Show prices in US dollars"]).out.split("\n")[0];
      pass(ancestor(dir, usd, "origin/main"), "The pushed history wasn't rewritten (the dollar commit is still there)", "Never reset or rebase commits others may have pulled: use git revert");
      const page = git(dir, ["show", "main:product.html"], { allowFail: true }).out;
      pass(/350 EGP/.test(page), "The dollar prices are undone: product.html shows 350 EGP", "git revert <the dollar commit>");
      pass(subjects(dir, "main").some((s) => /^Revert /.test(s)), "…with a revert commit that says what it undoes");
      const everEnv = git(dir, ["log", "--format=%H", "main", "--", ".env"]).out;
      pass(everEnv === "", "The secret .env is in no commit at all (it was never pushed, so the commit could be fixed)", "git rm --cached .env, add .env to .gitignore, then git commit --amend");
      pass(/^\.env/m.test(git(dir, ["show", "main:.gitignore"], { allowFail: true }).out), ".gitignore lists .env");
      pass(!subjects(dir, "main").includes("wip"), 'No commit is called "wip"', 'git commit --amend -m "Add a message form to the contact page"');
      pass(git(dir, ["rev-parse", "main"]).out === git(dir, ["rev-parse", "origin/main"]).out, "main is pushed (origin/main is the same commit)", "git push");
      pass(clean(dir), "Nothing left uncommitted");
    },
    solve(dir) {
      git(dir, ["rm", "-q", "--cached", ".env"]);
      write(dir, { ".gitignore": "node_modules/\n.env\n" });
      git(dir, ["add", ".gitignore"]);
      git(dir, ["commit", "-q", "--amend", "-m", "Add a message form to the contact page"]);
      const usd = git(dir, ["log", "--format=%h", "--fixed-strings", "--grep=Show prices in US dollars"]).out;
      git(dir, ["revert", "--no-edit", usd]);
      git(dir, ["push", "-q", "origin", "main"]);
    },
  },

  "05-rebase-release": {
    title: "Catch up with the team, then release",
    start(dir, name) {
      const origin = remotePair(name);
      const team = path.join(sandbox, `${name}-teammate`);
      git(sandbox, ["clone", "-q", origin, team], { allowFail: true });
      commit(team, "salma", "Add the header", { "header.html": "<header>ShopLite <a href=/cart>Cart</a></header>\n", "VERSION": "1.0.0\n" });
      git(team, ["push", "-q", "origin", "main"]);
      git(team, ["tag", "-a", "v1.0.0", "-m", "ShopLite 1.0.0"], { who: "salma" });
      git(team, ["push", "-q", "origin", "v1.0.0"]);
      git(sandbox, ["clone", "-q", origin, dir]);
      git(dir, ["switch", "-q", "-c", "feature/wishlist-count"]);
      commit(dir, "mona", "Show the wishlist count in the header", { "header.html": "<header>ShopLite <a href=/cart>Cart</a> <a href=/wishlist>Wishlist (0)</a></header>\n" });
      commit(dir, "mona", "Update the count when the wishlist changes", { "wishlist.js": "export const countLabel = (ids) => `Wishlist (${ids.length})`;\n" });
      commit(team, "omar", "Add the footer", { "footer.html": "<footer>© ShopLite</footer>\n" });
      commit(team, "omar", "Link the returns policy in the footer", { "footer.html": "<footer>© ShopLite · <a href=/returns>Returns</a></footer>\n" });
      git(team, ["push", "-q", "origin", "main"]);
      git(dir, ["push", "-q", "-u", "origin", "feature/wishlist-count"]);
      rmSync(team, { recursive: true, force: true });
    },
    check(dir, name) {
      if (!pass(isRepo(dir), "The kata repository exists")) return;
      const origin = path.join(sandbox, `${name}-github.git`);
      git(dir, ["fetch", "-q", "--tags", "--prune", "origin"]);
      const log = subjects(dir, "origin/main");
      const want = ["Add the footer", "Link the returns policy in the footer", "Show the wishlist count in the header", "Update the count when the wishlist changes"];
      pass(want.every((s) => log.includes(s)), "GitHub's main has the teammate's commits and yours", "git fetch, git rebase origin/main on your branch, then merge it into main and push");
      pass(git(dir, ["rev-list", "--merges", "origin/main"]).out === "", "main's history is a straight line (rebased, no merge commits)", "git rebase origin/main before merging; git merge --ff-only");
      pass(log.indexOf("Show the wishlist count in the header") < log.indexOf("Link the returns policy in the footer"), "Your commits come after the teammate's (on top of the new main)");
      const remoteBranches = git(origin, ["branch", "--list"]).out;
      pass(!/feature\/wishlist-count/.test(remoteBranches), "The feature branch is deleted on GitHub", "git push origin --delete feature/wishlist-count");
      const tagType = git(origin, ["cat-file", "-t", "v1.1.0"], { allowFail: true }).out;
      pass(tagType === "tag", "GitHub has an annotated tag v1.1.0", 'git tag -a v1.1.0 -m "…", then git push origin v1.1.0');
      pass(git(origin, ["rev-parse", "v1.1.0^{commit}"], { allowFail: true }).out === git(origin, ["rev-parse", "main"]).out, "v1.1.0 marks the tip of main");
      pass(/^1\.1\.0/.test(git(origin, ["show", "main:VERSION"], { allowFail: true }).out), "VERSION says 1.1.0 in the release", "Change VERSION, commit, then tag that commit");
      pass(clean(dir), "Nothing left uncommitted");
    },
    solve(dir) {
      git(dir, ["fetch", "-q", "origin"]);
      git(dir, ["rebase", "-q", "origin/main"]);
      git(dir, ["push", "-q", "--force-with-lease", "origin", "feature/wishlist-count"]);
      git(dir, ["switch", "-q", "main"]);
      git(dir, ["merge", "-q", "--ff-only", "origin/main"]);
      git(dir, ["merge", "-q", "--ff-only", "feature/wishlist-count"]);
      write(dir, { VERSION: "1.1.0\n" });
      git(dir, ["commit", "-q", "-am", "Release 1.1.0"]);
      git(dir, ["tag", "-a", "v1.1.0", "-m", "ShopLite 1.1.0: the wishlist count"]);
      git(dir, ["push", "-q", "origin", "main", "v1.1.0"]);
      git(dir, ["push", "-q", "origin", "--delete", "feature/wishlist-count"]);
      git(dir, ["branch", "-q", "-d", "feature/wishlist-count"]);
    },
  },
};

// ---------------------------------------------------------------- command line
function reset(name) {
  for (const p of [name, `${name}-github.git`, `${name}-teammate`]) rmSync(path.join(sandbox, p), { recursive: true, force: true });
}

export function startKata(name) {
  reset(name);
  mkdirSync(sandbox, { recursive: true });
  const dir = path.join(sandbox, name);
  mkdirSync(dir, { recursive: true });
  KATAS[name].start(dir, name);
  return dir;
}

export function checkKata(name) {
  results.length = 0;
  const dir = path.join(sandbox, name);
  if (!existsSync(dir)) {
    console.log(`✗ No sandbox yet: node scripts/kata.mjs start ${name}`);
    return false;
  }
  KATAS[name].check(dir, name);
  return results.length > 0 && results.every(Boolean);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [command, name] = process.argv.slice(2);
  if (command === "list" || !command) {
    for (const [id, k] of Object.entries(KATAS)) console.log(`${id.padEnd(20)} ${k.title}`);
    process.exit(0);
  }
  if (!KATAS[name]) {
    console.error(`Unknown kata "${name ?? ""}". node scripts/kata.mjs list shows them.`);
    process.exit(2);
  }
  if (command === "start") {
    const dir = startKata(name);
    console.log(`Ready: ${path.relative(process.cwd(), dir) || dir}\nRead katas/${name}/README.md, then work in that folder:\n  cd ${path.relative(process.cwd(), dir)}`);
  } else if (command === "check") {
    const ok = checkKata(name);
    console.log(ok ? `\n✓ ${name} done` : `\n✗ Not yet: fix the ✗ lines and check again`);
    process.exit(ok ? 0 : 1);
  } else if (command === "reset") {
    reset(name);
    console.log(`Deleted sandbox/${name}`);
  } else {
    console.error("Commands: list, start <kata>, check <kata>, reset <kata>");
    process.exit(2);
  }
}
