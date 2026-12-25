# GitHub, GitLab and Bitbucket

All three host Git repositories, review changes before merging, and run CI/CD. The Git commands are identical; the
words and the extras differ. Plans and limits as published in December 2026: check the pricing pages before choosing.

## The same idea, three names

| | GitHub | GitLab | Bitbucket |
|---|---|---|---|
| Review a branch before merging | Pull request | Merge request | Pull request |
| Group of repositories and people | Organization | Group (and subgroups) | Workspace and projects |
| CI/CD | GitHub Actions (`.github/workflows/*.yml`) | GitLab CI/CD (`.gitlab-ci.yml`) | Bitbucket Pipelines (`bitbucket-pipelines.yml`) |
| Machine that runs jobs | Runner (GitHub-hosted or self-hosted) | Runner (instance, group or project) | Runner (Atlassian-hosted or self-hosted) |
| Command-line tool | `gh` | `glab` | (none official; REST API) |
| Issue tracking | Issues, Projects | Issues, boards, epics (paid) | Jira (separate product) |
| Package and container registry | GitHub Packages, ghcr.io | Package and container registry per project | Through Jira/partners |

## Hosting and price

| | GitHub | GitLab | Bitbucket |
|---|---|---|---|
| Free tier | Unlimited public and private repositories and collaborators; Actions free on public repositories, a monthly allowance for private ones | Private top-level groups up to 5 users; 10 GiB per project; a monthly allowance of compute minutes | Up to 5 users per workspace; 50 build minutes a month; 1 GB of LFS storage |
| Self-managed | GitHub Enterprise Server (paid) | GitLab CE (free, open source) and EE | Bitbucket Data Center (paid; Bitbucket Server ended in 2024) |
| Open source | No (the product); many tools are | Yes: Community Edition | No |
| Best known for | The open-source community, Actions marketplace, Copilot | One application for the whole DevOps cycle; self-hosting | Integration with Jira and Confluence |

## How to choose

- **An open-source project, a portfolio, most new teams**: GitHub, where the developers and the integrations are.
- **Code that must stay on your own servers** (government, banks, air-gapped networks), or one tool from issue to
  deployment: GitLab, self-managed CE or EE.
- **A company already on Jira and Confluence**: Bitbucket, whose pull requests link to Jira issues natively.
- **Moving** is cheap for the code (`git push --mirror` to the new host) and costs more for everything around it: CI
  files, issues, permissions, integrations. All three have importers for the other two.
