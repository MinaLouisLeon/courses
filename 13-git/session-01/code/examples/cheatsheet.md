# Git cheat sheet

## Set up (once per computer)

| Command | Does |
|---|---|
| `git config --global user.name "Salma Adel"` | Your name on every commit |
| `git config --global user.email "salma@example.com"` | Your email (use GitHub's no-reply address to keep yours private) |
| `git config --global init.defaultBranch main` | New repositories start on `main` (the default from Git 3.0) |
| `git config --global pull.rebase true` | `git pull` rebases your local commits instead of making merge commits |
| `git config --global core.autocrlf true` | Windows only: CRLF in your files, LF in the repository (or use `.gitattributes`) |
| `git config --list --show-origin` | Every setting and the file it comes from |

## Start

| Command | Does |
|---|---|
| `git init` | Make this folder a repository |
| `git clone <url>` | Copy a repository, with its whole history, and set `origin` |

## The daily loop

| Command | Does |
|---|---|
| `git status` | What changed, what's staged, which branch |
| `git diff` / `git diff --staged` | Changes not staged yet / staged for the next commit |
| `git add <file>` / `git add -p` | Stage a file / choose changes piece by piece |
| `git commit -m "Add the cart page"` | Save the staged snapshot with a message |
| `git log --oneline --graph --all` | The history as a graph |
| `git show <commit>` | One commit's message and changes |
| `git restore <file>` | Throw away unstaged changes to a file |
| `git restore --staged <file>` | Unstage, keeping the changes |

## Branches

| Command | Does |
|---|---|
| `git switch -c feature/wishlist` | Create a branch and switch to it |
| `git switch main` | Switch branches |
| `git branch` / `git branch -d <name>` | List / delete a merged branch |
| `git merge <branch>` | Bring a branch's commits into the current one |
| `git rebase main` | Replay your commits on top of `main` (only on commits nobody else has) |
| `git merge --abort` / `git rebase --abort` | Back out of a merge or rebase in progress |
| `git stash` / `git stash pop` | Put uncommitted work aside / bring it back |

## Remotes

| Command | Does |
|---|---|
| `git remote -v` | Where `origin` (and other remotes) point |
| `git fetch` | Download new commits; change nothing of yours |
| `git pull` | `fetch` + merge (or rebase) into your branch |
| `git push -u origin feature/wishlist` | Upload a branch and remember where it goes |
| `git push --force-with-lease` | Replace a rebased branch, but only if nobody pushed to it meanwhile |
| `git push origin --delete <branch>` | Delete a branch on the remote |

## Undo

| Situation | Command |
|---|---|
| Wrong message or forgotten file in the last commit (not pushed) | `git commit --amend` |
| Committed a file that should be ignored | `git rm --cached <file>`, add it to `.gitignore`, commit |
| Undo a commit that's already pushed | `git revert <commit>` (a new commit that reverses it) |
| Throw away local commits (not pushed) | `git reset --hard <commit>` (careful: uncommitted work is lost too) |
| "I've lost a commit" | `git reflog`: every position HEAD had in the last 90 days |

## Investigate

| Command | Does |
|---|---|
| `git blame <file>` | Who last changed each line, in which commit |
| `git log -S "NEAR_FEE"` | Commits that added or removed that text |
| `git log -- <file>` | Commits that changed a file |
| `git bisect start` / `good` / `bad` / `run <test>` | Binary-search the commit that broke something |

## Release

| Command | Does |
|---|---|
| `git tag -a v1.1.0 -m "…"` | An annotated tag: who, when, why (use these for releases) |
| `git push origin v1.1.0` | Tags aren't pushed with branches: push them explicitly |
| `git describe --tags` | The nearest tag and how far you are from it (`v1.1.0-3-g1a2b3c4`) |
