// How Git stores your work, shown on a real repository. node examples/01-inside-git.mjs
// Creates a throwaway repository, makes two commits, and prints the objects Git wrote: blobs (file contents),
// trees (folders), commits (a tree + parent + author + message), and the refs that point at them.
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const dir = mkdtempSync(path.join(tmpdir(), "inside-git-"));
const env = { ...process.env, GIT_AUTHOR_NAME: "Salma Adel", GIT_AUTHOR_EMAIL: "salma@shoplite.test", GIT_COMMITTER_NAME: "Salma Adel", GIT_COMMITTER_EMAIL: "salma@shoplite.test", GIT_AUTHOR_DATE: "2026-12-01T10:00:00Z", GIT_COMMITTER_DATE: "2026-12-01T10:00:00Z" };
const git = (...args) => spawnSync("git", ["-c", "core.autocrlf=false", "-c", "commit.gpgsign=false", ...args], { cwd: dir, env, encoding: "utf8" }).stdout.trim();
const show = (title, text) => console.log(`\n── ${title}\n${text}`);

git("init", "-q", "-b", "main");
mkdirSync(path.join(dir, "src"));
writeFileSync(path.join(dir, "README.md"), "# ShopLite\n");
writeFileSync(path.join(dir, "src", "delivery.js"), "export const NEAR_FEE = 60;\n");

show("1. A blob is a file's contents, named by its hash", `git hash-object README.md → ${git("hash-object", "README.md")}\nThe same contents always get the same name, on every computer.`);

git("add", ".");
show("2. git add writes the blobs and records them in the index (the staging area)", git("ls-files", "--stage"));

git("commit", "-q", "-m", "Add the README and delivery rules");
const first = git("rev-parse", "HEAD");
show(`3. A commit object (git cat-file -p ${first.slice(0, 7)})`, git("cat-file", "-p", first));
const tree = git("rev-parse", "HEAD^{tree}");
show(`4. Its tree: a folder listing, names → blobs and subtrees (git cat-file -p ${tree.slice(0, 7)})`, git("cat-file", "-p", tree));
const refFile = path.join(dir, ".git", "refs", "heads", "main");
const branchLine = existsSync(refFile)
  ? `.git/refs/heads/main → ${readFileSync(refFile, "utf8").trim()}`
  : `main → ${git("rev-parse", "main")}   (stored in the newer "reftable" format, not as a file: git show-ref lists it)`;
show("5. A branch is a name holding one commit's hash", `${branchLine}\nHEAD → ${git("symbolic-ref", "HEAD")}   (HEAD says which branch you're on)`);

writeFileSync(path.join(dir, "src", "delivery.js"), "export const NEAR_FEE = 60;\nexport const FAR_FEE = 85;\n");
git("commit", "-q", "-am", "Add the far fee");
show("6. The second commit points at its parent: history is a chain of snapshots", git("cat-file", "-p", "HEAD"));
show("7. Only what changed is new: README.md's blob is reused", `README.md in commit 1: ${git("rev-parse", `${first}:README.md`)}\nREADME.md in commit 2: ${git("rev-parse", "HEAD:README.md")}`);

git("switch", "-q", "-c", "feature/freeship");
show("8. Creating a branch writes one small file: no files are copied", `feature/freeship → ${git("rev-parse", "feature/freeship")}\nmain             → ${git("rev-parse", "main")}`);

show("9. Everything Git stored", git("count-objects", "-v").split("\n").slice(0, 2).join("\n") + `\n(${git("rev-list", "--all", "--objects").split("\n").length} objects: 2 commits, 4 trees, 3 blobs)`);
rmSync(dir, { recursive: true, force: true });
