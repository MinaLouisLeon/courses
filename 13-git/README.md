# Course 13 · Getting Started with Git and GitHub

Two sessions and a self-study sheet. Each session folder has `content.md` (the source), `slides.pptx`,
`instructor-guide.pdf` and `code/`. Build with `npm run build -- 13-git/session-0X` from the courses folder.

| Part | Topics (outline) | Code |
|---|---|---|
| **Session 1: Git and GitHub** | Introduction and installation of Git · How Git version control works · Useful Git commands and basic concepts · Introduction to GitHub · Useful GitHub commands | Five graded katas (`node scripts/kata.mjs start 01-first-repo` … `check`), an object-inspector example, cheat sheets, the ShopLite team-workflow homework |
| **Session 2: GitLab and Bitbucket** | Difference between GitLab and GitHub · Setting up a GitLab repo on Windows · Downloading and installing GitLab · Bitbucket vs GitHub vs GitLab | SSH + second remote task with `check-remotes.mjs`, a merge-request task, GitLab CE + runner in Docker Compose, comparisons, the two-hosts homework |
| **Self-study** | Install Git, a GitHub repository, branches, a pull request, a conflict, revert, a release | `activity-sheet.pdf` and `self-check.mjs` |

**ShopLite milestone 9, part 2 (Git workflow):** `CONTRIBUTING.md`, pull-request and issue templates, `CODEOWNERS`,
`.gitattributes`, a Conventional Commits check (`scripts/check-commits.mjs`, run on pull requests in CI),
`.gitlab-ci.yml` with GitLab templates, and `CHANGELOG.md`. Milestone 9 is complete.

**Before class:** session 1 katas need only Git and Node. Session 2 needs GitLab.com accounts (new accounts may have to
verify their identity before CI runs on shared runners) and, for the instructor's demo, Docker with 8 GB of memory and
`code/gitlab-self-managed` started 5 minutes early.

**Deprecated → Modern boxes:** master → main · SHA-1 and file refs → Git 3.0 · checkout → switch/restore ·
passwords → tokens and SSH · hub → gh · Windows 10 → Windows 11 · "GitLab on Windows" and source installs → the Linux
package, Docker, GitLab.com · Bitbucket Server → Data Center/Cloud · Mercurial on Bitbucket → Git.
