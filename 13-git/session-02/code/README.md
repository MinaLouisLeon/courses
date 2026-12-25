# Session code: GitLab (and Bitbucket)

| Folder | What's there |
|---|---|
| `gitlab-self-managed/` | GitLab Community Edition and a runner in Docker Compose, with the steps to sign in, push and run CI on your own GitLab (instructor demo or lab machine; 8 GB of memory for Docker) |
| `tasks/01-ssh-and-remote/` | An SSH key on Windows, the key on GitLab.com, ShopLite pushed to a second remote; checked by `node scripts/check-remotes.mjs <repository>` |
| `tasks/02-merge-request/` | An issue, a branch, a merge request with templates and a pipeline, a review, a merge |
| `examples/comparison.md` | GitHub, GitLab and Bitbucket: the same ideas under different names, free tiers, self-managed options, how to choose |
| `examples/glab-cli.md` | GitLab's command-line tool next to GitHub's `gh` |
| `examples/two-remotes.md` | Several remotes, pushing to two hosts at once, moving a repository with `--mirror` |
| `homework/` | ShopLite green on both hosts, a CI comparison, one feature the GitLab way, a hosting recommendation |

ShopLite (milestone 9) already has `.gitlab-ci.yml` and GitLab's issue and merge request templates in `.gitlab/`.
