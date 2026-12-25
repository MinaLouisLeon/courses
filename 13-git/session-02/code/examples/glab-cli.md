# GitLab from the command line: glab

Install: `winget install glab.glab` (Windows), `brew install glab` (macOS), or packages from GitLab's `cli` project.
Then `glab auth login` (GitLab.com or your own instance's address).

| Command | Does | GitHub's `gh` equivalent |
|---|---|---|
| `glab repo create shoplite --private` | Create a project | `gh repo create` |
| `glab repo clone <you>/shoplite` | Clone | `gh repo clone` |
| `glab issue create -t "…"` / `glab issue list` | Issues | `gh issue …` |
| `glab mr create --fill --remove-source-branch` | Open a merge request from this branch | `gh pr create --fill` |
| `glab mr list` / `glab mr checkout 7` / `glab mr diff 7` | List, check out, read | `gh pr list/checkout/diff` |
| `glab mr approve 7` / `glab mr note 7 -m "…"` | Review | `gh pr review` |
| `glab mr merge 7 --rebase` | Merge | `gh pr merge --rebase` |
| `glab ci status` / `glab ci view` / `glab ci trace` | The current pipeline, live, and a job's log | `gh run watch` / `gh run view --log` |
| `glab ci lint` | Check `.gitlab-ci.yml` before pushing | (none) |
| `glab release create v1.0.0 --notes "…"` | A release from a tag | `gh release create` |
