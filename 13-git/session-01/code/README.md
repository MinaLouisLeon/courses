# Session code: Git and GitHub

No packages to install: only Git (2.28 or newer, from https://git-scm.com) and Node.js 22.18 or newer, which run the
katas and checks. On Windows, use **Git Bash** (installed with Git for Windows) or PowerShell 7 for the commands.

## Katas

A kata is a practice repository in a known state. `start` builds it in `sandbox/` (with a pretend GitHub remote when
the kata needs one), you work in it with ordinary Git commands, and `check` says what's done and what's not.

```bash
node scripts/kata.mjs list
node scripts/kata.mjs start 01-first-repo
cd sandbox/01-first-repo           # work here, as in any repository
cd ../..
node scripts/kata.mjs check 01-first-repo
node scripts/kata.mjs reset 01-first-repo     # start again from scratch
```

| Kata | Practises |
|---|---|
| `01-first-repo` | `config`, `init`, `.gitignore`, `status`, `add`, `commit`, messages |
| `02-history` | `log`, `show`, `diff`, `blame`, `log -S`, `bisect` (find the commit that broke a test) |
| `03-merge-conflict` | branches, `merge`, resolving a conflict, deleting branches |
| `04-undo` | `commit --amend`, `rm --cached`, `revert`, `reflog`, `push`; what not to rewrite |
| `05-rebase-release` | `fetch`, `rebase`, `push --force-with-lease`, `merge --ff-only`, annotated tags, deleting a remote branch |

Each kata's instructions are in `katas/<name>/README.md`; worked solutions in `solutions/README.md`. For the
instructor: `node scripts/selftest.mjs` checks that every kata fails when started and passes when solved.

## Examples

| File | What it is |
|---|---|
| `examples/01-inside-git.mjs` | `node examples/01-inside-git.mjs`: makes two commits and prints the blobs, trees, commits and refs Git wrote |
| `examples/cheatsheet.md` | The commands of this session, grouped by task |
| `examples/github-cli.md` | `gh`: repositories, issues, pull requests, reviews, CI runs, releases from the terminal |
| `examples/workflows.md` | GitHub flow, trunk-based, Git flow; Conventional Commits; branch names |
| `examples/gitignore-node.txt`, `gitattributes.txt` | Starting points for a Node.js project's `.gitignore` and `.gitattributes` |

The homework (`homework/`) sets up ShopLite's team workflow on GitHub.
