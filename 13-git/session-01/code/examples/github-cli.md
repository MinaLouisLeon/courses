# GitHub from the command line: gh

Install: `winget install GitHub.cli` (Windows), `brew install gh` (macOS), or the packages on https://cli.github.com.
Then `gh auth login` once: it signs in through the browser and sets up Git to push over HTTPS with your account.

| Command | Does |
|---|---|
| `gh auth login` / `gh auth status` | Sign in / check who you are |
| `gh repo create shoplite --private --source=. --push` | Create a GitHub repository from this folder and push it |
| `gh repo clone owner/repo` | Clone by name |
| `gh repo view --web` | Open the repository in the browser |
| `gh issue create --title "…" --body "…"` / `gh issue list` | Report / list issues |
| `gh pr create --fill` | Open a pull request from the current branch (title and body from the commits) |
| `gh pr list` / `gh pr status` | Open pull requests / yours and those waiting for your review |
| `gh pr checkout 42` | Get pull request #42's branch locally, to run and review it |
| `gh pr diff 42` / `gh pr review 42 --approve` / `--request-changes -b "…"` | Read and review |
| `gh pr checks` | The CI status of the current branch's pull request |
| `gh pr merge --rebase --delete-branch` | Merge it (or `--squash`, `--merge`) and delete the branch |
| `gh run list` / `gh run watch` / `gh run view --log-failed` | Workflow runs, a live run, why one failed |
| `gh release create v1.1.0 --generate-notes` | A GitHub release from a tag, with notes from the merged pull requests |
| `gh api repos/{owner}/{repo}/branches/main/protection` | Any GitHub API call, authenticated |

## The same tasks on github.com

New repository: **+** → New repository. Pull request: push a branch, then "Compare & pull request". Review: the
**Files changed** tab, comment on a line, then "Review changes". Protect `main`: Settings → Rules → Rulesets → New
branch ruleset (require a pull request, require status checks such as "CI", block force pushes).
