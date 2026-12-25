---
track: React Track
course: "Getting Started with Git and GitHub"
courseShort: Git
courseNo: "13"
session: 2
title: GitLab and Bitbucket
subtitle: The same Git on other hosts - GitLab.com and self-managed GitLab, a repository set up from Windows, and how the three platforms compare
glyph: "◆"
version: "1.0"
objectives:
  - Explain what GitLab is and how it differs from GitHub - one DevOps application, open core, self-managed or GitLab.com
  - Map GitHub's ideas to GitLab's - merge requests, groups, GitLab CI/CD, runners
  - Set up a GitLab repository from Windows - an ed25519 SSH key, the SSH agent, a project, a second remote, a push
  - Run a merge request with templates and a pipeline from start to finish
  - Install GitLab self-managed the supported ways (Linux package, Docker, Kubernetes) and run it in Docker for a lab
  - Compare Bitbucket, GitHub and GitLab and recommend one for a given team
prerequisites:
  - "Session 1: Git, remotes, pull requests, GitHub flow"
  - "Course 11 (Docker) for the self-managed demo"
  - "ShopLite milestone 9 (it already has .gitlab-ci.yml and GitLab templates)"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/tasks/01-ssh-and-remote/` and `scripts/check-remotes.mjs`: ShopLite on GitLab over SSH, checked"
  - "`code/tasks/02-merge-request/`: an issue, a merge request and a pipeline"
  - "`code/gitlab-self-managed/`: GitLab CE and a runner in Docker Compose, with the steps"
  - "`code/examples/`: the three platforms compared, glab next to gh, several remotes"
  - "`code/homework/`: ShopLite green on GitHub and GitLab, a CI comparison, a hosting recommendation"
outline:
  - Difference Between GitLab and GitHub
  - How to setup GitLab Repo in Windows 10
  - How to download and install GitLab?
  - Bitbucket vs GitHub vs GitLab
flow:
  - "What GitLab is; open core and editions; the same ideas under other names; GitLab CI/CD vs Actions"
  - "Windows 11 (and 10); an ed25519 key and the SSH agent; a project on GitLab.com; a second remote; task 01; a merge request with a pipeline, task 02"
  - "Why GitLab doesn't install on Windows; the Linux package, Docker, Kubernetes; GitLab CE in Docker for a lab; runners; upgrades and backups"
  - "Bitbucket Cloud and Data Center; the three side by side; choosing; moving between them; homework"
titleNotes: |
  Git doesn't care where a repository is hosted: the commands from session 1 work everywhere. What changes between
  GitHub, GitLab and Bitbucket is everything around Git: reviews, CI, issues, permissions, and whether you can run it
  on your own servers. Many Egyptian companies and banks self-host GitLab, so it's worth knowing well.
agendaNotes: |
  Four outline topics. Students do the Windows setup and a merge request on GitLab.com; the instructor shows
  self-managed GitLab running in Docker (start it before class: it needs 3–5 minutes and 8 GB of memory).
---

# GitLab and Bitbucket

Session 1 put ShopLite on GitHub. Many companies use another host: **GitLab**, either on GitLab.com or on their own
servers, or **Bitbucket**, alongside Jira. The Git underneath is identical: `clone`, `commit`, `push` and `rebase`
behave the same way. What differs is the platform around it: how changes are reviewed, how CI is configured, how
issues and permissions are organized, what's free, and whether you can install it yourself.

This session follows the outline: how GitLab differs from GitHub; setting up a GitLab repository from Windows (an SSH
key, a project, a second remote, a merge request with a pipeline); installing GitLab yourself, the supported way, and
running it in Docker for a lab; and Bitbucket, GitHub and GitLab side by side, so students can recommend one.

::: ar
وضعنا ShopLite على GitHub في الجلسة الأولى، لكن شركات كثيرة تستخدم خادماً آخر: GitLab على موقعه أو على خوادمها الخاصة، أو Bitbucket مع Jira. ويبقى Git نفسه كما هو، فالأوامر clone و commit و push و rebase تعمل بالطريقة نفسها، ويختلف ما حوله: طريقة مراجعة التغييرات، وإعداد CI، وتنظيم المهام والصلاحيات، وما هو مجاني، وإمكانية التثبيت على خوادمك. تتبع الجلسة المخطط: الفرق بين GitLab و GitHub، ثم إعداد مستودع GitLab من Windows بمفتاح SSH ونسخة بعيدة ثانية وطلب دمج مع مسار CI، ثم تثبيت GitLab بالطريقة المدعومة وتشغيله في Docker للتجربة، ثم مقارنة Bitbucket و GitHub و GitLab لاختيار الأنسب.
:::

```slide
type: cards
title: "Today: same Git, other hosts"
cards:
  - title: "GitLab vs GitHub"
    text: "One DevOps application; merge requests, groups, GitLab CI."
    icon: "◆"
  - title: "From Windows"
    text: "An SSH key, a project, a second remote, a merge request."
    icon: "⌘"
    color: teal
  - title: "Install GitLab"
    text: "The supported ways, and a lab in Docker."
    icon: "⤓"
  - title: "Choose"
    text: "Bitbucket, GitHub or GitLab for a team."
    icon: "?"
    color: teal
notes: |
  Ask who has seen GitLab at an internship or a job. In Egypt, banks and government suppliers often self-host it.
```

## Difference Between GitLab and GitHub

### What GitLab is

GitLab started in 2011 as an open-source alternative to GitHub that companies could run on their own servers, and
became a company in 2014. It describes itself as **one application for the whole DevOps cycle**: planning (issues,
boards, epics), code (repositories, merge requests), CI/CD, security scanning, package and container registries,
deployments and monitoring, in one product with one permission model. GitLab releases a new version every month.

It's **open core**: the **Community Edition** (CE) is open source and free to self-host; the **Enterprise Edition**
(EE) adds paid features in the Premium and Ultimate tiers. You can use it two ways:

| | GitLab.com | GitLab Self-Managed |
|---|---|---|
| Who runs it | GitLab | You, on your servers or cloud |
| Cost to start | Free tier; Premium and Ultimate per user | CE free; EE tiers per user |
| Updates | Always the latest | You upgrade (monthly releases) |
| Fits | Most teams, open source, students | Code that must stay inside a company (banks, government), air-gapped networks |

GitLab.com's Free tier allows up to **five users** in a private top-level group, **10 GiB** per project, and a small
monthly allowance of compute minutes for CI on GitLab's runners; public projects aren't limited to five users.

### The same ideas under other names

| GitHub | GitLab | Notes |
|---|---|---|
| Pull request | **Merge request** (MR) | Same idea: review a branch before merging |
| Organization | **Group**, with **subgroups** | Groups nest: `company/backend/payments` |
| Repository | **Project** | A project also holds its issues, CI, registry, wiki |
| Actions (`.github/workflows/*.yml`) | **GitLab CI/CD** (`.gitlab-ci.yml`) | One file per project, stages and jobs |
| Runner | Runner (instance, group or project) | Self-hosted runners are free on both |
| `gh` | **`glab`** | Same commands, mostly (`glab mr create`) |
| Draft pull request | Draft merge request | |
| Rulesets / branch protection | **Protected branches** + merge checks | "Pipelines must succeed" before merge |
| Issue forms (`.github/ISSUE_TEMPLATE/`) | Description templates (`.gitlab/issue_templates/`, `merge_request_templates/`) | Markdown; quick actions like `/label ~bug` |

### GitLab CI/CD next to GitHub Actions

GitLab CI was built into GitLab from 2015 and remains its centre. A pipeline is one file, `.gitlab-ci.yml`, at the
root of the project: **stages** run in order, **jobs** in the same stage run in parallel, each job runs in a fresh
container from an **image** on a **runner**. ShopLite's (milestone 9) runs the same checks as its GitHub workflow:

```yaml
stages: [check, test, trace, build]
default:
  image: node:26
shop:
  stage: test
  script:
    - npm ci
    - npm run lint
    - npm run coverage
  artifacts:
    paths: [coverage/]
trace:
  stage: trace
  needs: [shop, api]
  script:
    - npm ci && npm ci --prefix api
    - npm run trace
```

| GitHub Actions | GitLab CI/CD |
|---|---|
| Workflow, triggered by `on:` | Pipeline, filtered by `workflow: rules:` |
| Job with `steps:` (often reusable `uses:` actions) | Job with `script:` (shell commands) |
| `needs:` between jobs | `stages:` order, or `needs:` for a graph |
| `actions/cache` | `cache:` with a key |
| `actions/upload-artifact` | `artifacts:` |
| Secrets in settings, `${{ secrets.X }}` | CI/CD variables in settings, `$X` (masked, protected) |
| Marketplace of actions | `include:` templates and the CI/CD Catalog of components |

GitLab shows the pipeline on every merge request, with coverage, test reports and security findings in the MR itself.

::: ar
بدأ GitLab عام 2011 بديلاً مفتوح المصدر لـ GitHub يمكن للشركات تشغيله على خوادمها، ويقدم نفسه تطبيقاً واحداً لدورة DevOps كاملة: التخطيط والمستودعات وطلبات الدمج و CI/CD والفحص الأمني والسجلات والنشر، مع إصدار جديد كل شهر. وهو مفتوح النواة (open core): نسخة المجتمع (CE) مجانية ومفتوحة المصدر، ونسخة المؤسسات (EE) تضيف مزايا مدفوعة. ويمكن استخدامه على GitLab.com أو تثبيته ذاتياً (self-managed). الأفكار نفسها بأسماء أخرى: طلب الدمج يسمى merge request، والمنظمة تسمى group ولها مجموعات فرعية، و Actions يقابلها GitLab CI/CD في ملف ‎.gitlab-ci.yml‎ بمراحل (stages) ووظائف (jobs) تعمل كل منها في حاوية جديدة على runner.
:::

```slide
type: section
title: Difference Between GitLab and GitHub
subtitle: One DevOps application, open core, GitLab.com or self-managed, the same ideas under other names
```

```slide
type: compare
title: "GitLab.com or self-managed?"
left:
  label: "GitLab.com"
  color: teal
  title: "GitLab runs it"
  items:
    - "Free tier: 5 users per private group, 10 GiB per project"
    - "Always the latest version"
    - "Most teams, students, open source"
right:
  label: "Self-managed"
  color: accent
  title: "You run it"
  items:
    - "CE free and open source; EE paid tiers"
    - "You upgrade, back up, secure"
    - "Banks, government, air-gapped networks"
notes: |
  Open core: the Community Edition is MIT-licensed; Premium and Ultimate add features such as required approvals and epics.
```

```slide
type: cards
title: "Same idea, other name"
cards:
  - title: "Merge request"
    text: "GitHub's pull request."
    icon: "⇄"
    color: teal
  - title: "Group, subgroup"
    text: "Organizations that nest."
    icon: "▤"
  - title: "Project"
    text: "Repository + issues + CI + registry."
    icon: "◆"
  - title: ".gitlab-ci.yml"
    text: "GitHub Actions' workflows."
    icon: "▶"
  - title: "glab"
    text: "GitHub's gh."
    icon: "›_"
notes: |
  examples/comparison.md has the full table, including templates (.gitlab/) and protected branches.
```

```slide
type: code
title: "ShopLite's GitLab pipeline"
lang: yaml
file: shoplite/.gitlab-ci.yml
steps:
  - caption: "**Stages run in order**; every job runs in a fresh container."
    code: |
      stages: [check, test, trace, build]
      default:
        image: node:26
  - caption: "**Jobs are shell scripts**, with artifacts to keep."
    code: |
      shop:
        stage: test
        script:
          - npm ci
          - npm run lint
          - npm run coverage
        artifacts:
          paths: [coverage/]
  - caption: "**needs** turns stages into a graph: trace waits for shop and api only."
    code: |
      trace:
        stage: trace
        needs: [shop, api]
        script:
          - npm ci && npm ci --prefix api
          - npm run trace
notes: |
  The same checks as .github/workflows/ci.yml. The homework asks students to map each Actions idea to GitLab's.
```

## How to setup GitLab Repo in Windows 10

The steps are the same on Windows 10 and 11; the commands are PowerShell, with Git Bash equivalents where they differ.

### 1. Git and an SSH key

Git for Windows from session 1. Windows 10 (since 2018) and 11 include **OpenSSH**. Create a key pair:

```powershell
ssh-keygen -t ed25519 -C "salma@example.com"     # press Enter for C:\Users\<you>\.ssh\id_ed25519, then a passphrase
```

`id_ed25519` is the **private** key: it never leaves your computer. `id_ed25519.pub` is the **public** key: you give it
to GitLab (and GitHub, and servers). **Ed25519** keys are short, fast and secure; use them rather than RSA. The
**passphrase** protects the key if the laptop is stolen; the **SSH agent** remembers it, so you type it once per
session. Start the agent service once, in PowerShell as administrator:

```powershell
Get-Service ssh-agent | Set-Service -StartupType Automatic
Start-Service ssh-agent
```

Then, as yourself: `ssh-add $env:USERPROFILE\.ssh\id_ed25519`. Git for Windows ships its own `ssh`; to make Git use
Windows' OpenSSH and its agent: `git config --global core.sshCommand "C:/Windows/System32/OpenSSH/ssh.exe"`.

### 2. The key on GitLab

Copy the public key (`Get-Content $env:USERPROFILE\.ssh\id_ed25519.pub | Set-Clipboard`), then on GitLab.com: avatar →
**Preferences → SSH Keys → Add new key**, paste, give it a title and an expiry date. Test:

```powershell
ssh -T git@gitlab.com            # "Welcome to GitLab, @salma!"
```

The first connection asks you to confirm GitLab's host key fingerprint: compare it with the one in GitLab's
documentation before answering `yes`. That check is what protects you from a fake server.

### 3. A project and a remote

On GitLab.com: **New project → Create blank project**, name `shoplite`, visibility **Private**, and untick
"Initialize repository with a README" when you're pushing an existing repository. GitLab then shows the commands. In
the ShopLite folder:

```bash
git remote add gitlab git@gitlab.com:salma/shoplite.git
git remote -v                     # origin → GitHub, gitlab → GitLab
git push -u gitlab main
git push gitlab --tags
```

A repository can have any number of remotes. ShopLite now lives on GitHub (`origin`) and GitLab (`gitlab`); `git
push gitlab main` keeps GitLab current, or GitLab's **push mirroring** (Settings → Repository → Mirroring
repositories) copies every GitLab push to GitHub automatically. Starting from GitLab instead? `git clone
git@gitlab.com:salma/shoplite.git` sets `origin` to GitLab.

**Over HTTPS** instead of SSH, GitLab needs a **personal access token** (Preferences → Access tokens, scopes
`read_repository` and `write_repository`, with an expiry) in place of a password; Git Credential Manager stores it.

### 4. A merge request with a pipeline

Pushing `main` started ShopLite's pipeline (**Build → Pipelines**). New GitLab.com accounts may need to verify their
identity before using GitLab's shared runners: it's how GitLab limits crypto-mining abuse of free CI. Then the flow is
session 1's, in GitLab's words:

1. **Plan → Issues → New issue** from the *Feature* template (`.gitlab/issue_templates/Feature.md`).
2. A branch, Conventional Commits, `git push -u gitlab feature/1-delivery-days`. Git prints a link to create the MR,
   or `glab mr create --fill`.
3. The MR from the *Default* template, `Closes #1` in the description. The pipeline runs on the MR: `commits`,
   `shop`, `api`, `trace`, `images`, with coverage shown.
4. Review in **Changes**: comment on lines, start threads, resolve them. Turn on **Settings → Merge requests → Merge
   checks → Pipelines must succeed** (and "All threads must be resolved").
5. **Merge**, with "Delete source branch". The issue closes itself.

::: deprecated Windows 10 → Windows 11
#### What it is
Windows 10, released in 2015, the system the outline names for this setup.

#### Why it's deprecated
Microsoft ended support for Windows 10 on 14 October 2025: no more security updates for most users, apart from a paid
or enrolled Extended Security Updates year. A developer machine that holds SSH keys and tokens shouldn't run an
unpatched system.

#### What replaced it
Windows 11, which needs a TPM 2.0 chip and a supported processor. Every step in this section is identical on it, and
its Terminal app opens PowerShell, Git Bash and WSL in tabs.

#### When you'll still see it
On older PCs that can't run Windows 11, in labs, and in tutorials. The Git, SSH and GitLab steps work the same; the
system itself should be upgraded or replaced.
:::

::: task Task 01: ShopLite on GitLab, over SSH, from Windows
Create an ed25519 key, start the SSH agent, add the public key to GitLab.com and test it with `ssh -T`. Create a
private, empty `shoplite` project, add it as a second remote called `gitlab` (SSH URL), and push `main` and the tags.
`node scripts/check-remotes.mjs <path to ShopLite>` checks the key, both remotes, the SSH URL, that GitLab answers,
and that GitLab's and GitHub's `main` are your `main`.
:::

::: solution
```powershell
ssh-keygen -t ed25519 -C "you@example.com"
# PowerShell as administrator, once:
Get-Service ssh-agent | Set-Service -StartupType Automatic; Start-Service ssh-agent
ssh-add $env:USERPROFILE\.ssh\id_ed25519
git config --global core.sshCommand "C:/Windows/System32/OpenSSH/ssh.exe"
Get-Content $env:USERPROFILE\.ssh\id_ed25519.pub | Set-Clipboard     # paste into GitLab → Preferences → SSH Keys
ssh -T git@gitlab.com
cd C:\path\to\shoplite
git remote add gitlab git@gitlab.com:<you>/shoplite.git
git push -u gitlab main
git push gitlab --tags
```

The usual failures: "Permission denied (publickey)" (the key isn't added in GitLab, or Git uses a different `ssh`
than the agent: set `core.sshCommand`), and "remote contains work that you do not have" (the project was created with
a README: delete and recreate it empty, or `git pull gitlab main --allow-unrelated-histories` once).
:::

::: task Task 02: a merge request with a pipeline
On the GitLab copy: an issue from the *Feature* template, a branch `feature/<issue>-delivery-days`, a change in
Conventional Commits, a merge request from the *Default* template that closes the issue, a green pipeline, one review
thread resolved, "Pipelines must succeed" turned on, and a merge with the source branch deleted. Hand in the MR's link
and a screenshot of its pipeline.
:::

::: solution
The steps are in `tasks/02-merge-request/README.md`. What to look for in the hand-in: the MR's "Closes #" link and the
closed issue; the pipeline graph with all five jobs (the `commits` job only appears on MRs); coverage on the MR page;
the resolved thread; and "Merged by … with a rebase" or "merge commit" depending on the project's merge method
(Settings → Merge requests: choose **Fast-forward merge** to match ShopLite's rebase rule).
:::

::: ar
خطوات إعداد مستودع GitLab متطابقة على Windows 10 و 11. ننشئ مفتاح SSH من نوع ed25519 بالأمر ssh-keygen، فيكون لدينا مفتاح خاص لا يغادر الجهاز ومفتاح عام نعطيه لـ GitLab، ونحميه بعبارة مرور، ونشغّل خدمة ssh-agent حتى لا نكتبها كل مرة. ننسخ المفتاح العام إلى GitLab من Preferences ثم SSH Keys، ونختبر الاتصال بالأمر ssh -T git@gitlab.com مع التحقق من بصمة الخادم في المرة الأولى. ثم ننشئ مشروعاً فارغاً خاصاً، ونضيفه نسخة بعيدة ثانية باسم gitlab، وندفع main والوسوم. وعبر HTTPS نحتاج رمز وصول شخصياً بدلاً من كلمة المرور. ثم ننشئ طلب دمج (merge request) من قالب، ونتابع مسار CI، ونراجع، ونفعّل شرط نجاح المسار قبل الدمج. وقد انتهى دعم Windows 10 في أكتوبر 2025، فالأفضل Windows 11.
:::

```slide
type: section
title: How to setup GitLab Repo in Windows 10
subtitle: An ed25519 SSH key and the agent, the key on GitLab, a project, a second remote, a merge request
```

```slide
type: code
title: "An SSH key on Windows"
lang: powershell
file: tasks/01-ssh-and-remote/README.md
steps:
  - caption: "**A key pair**: the private part stays; the public part goes to GitLab."
    code: |
      ssh-keygen -t ed25519 -C "salma@example.com"
      # C:\Users\<you>\.ssh\id_ed25519      private: never share
      # C:\Users\<you>\.ssh\id_ed25519.pub  public: give to GitLab
  - caption: "**The agent** remembers the passphrase; Git uses Windows' OpenSSH."
    code: |
      # as administrator, once:
      Get-Service ssh-agent | Set-Service -StartupType Automatic
      Start-Service ssh-agent
      # as yourself:
      ssh-add $env:USERPROFILE\.ssh\id_ed25519
      git config --global core.sshCommand "C:/Windows/System32/OpenSSH/ssh.exe"
notes: |
  Ed25519: short, fast, secure. The passphrase protects the key if the laptop is stolen.
```

```slide
type: diagram
title: "How the key proves it's you"
steps:
  - caption: "GitLab holds your **public** key; only your **private** key can answer its challenge."
    nodes:
      - { id: pc, label: "Your PC: private key + agent", x: 0.3, y: 1.2, w: 3.8, h: 0.9, style: teal }
      - { id: gl, label: "GitLab: your public key", x: 7.8, y: 1.2, w: 3.8, h: 0.9, style: accent }
      - { id: ch, label: "challenge →", x: 4.6, y: 0.4, w: 2.8, h: 0.7, style: mist }
      - { id: sg, label: "← signed answer", x: 4.6, y: 2.2, w: 2.8, h: 0.7, style: mist }
    edges:
      - [gl, ch]
      - [ch, pc]
      - [pc, sg]
      - [sg, gl]
notes: |
  The first connection shows GitLab's host key fingerprint: check it against GitLab's docs. That protects you from a fake server.
```

```slide
type: code
title: "A project and a second remote"
lang: bash
file: tasks/01-ssh-and-remote/README.md
steps:
  - caption: "**Test**, then add GitLab next to GitHub."
    code: |
      ssh -T git@gitlab.com                  # Welcome to GitLab, @salma!
      git remote add gitlab git@gitlab.com:salma/shoplite.git
      git remote -v                          # origin → GitHub, gitlab → GitLab
  - caption: "**Push** the history and tags; check."
    code: |
      git push -u gitlab main
      git push gitlab --tags
      node scripts/check-remotes.mjs C:\path\to\shoplite
notes: |
  Create the GitLab project empty (no README), or the first push is refused. HTTPS works too, with a personal access token.
```

```slide
type: diagram
title: "A merge request on GitLab"
steps:
  - caption: "Issue → branch → MR from a template → pipeline → review → merge, branch deleted, issue closed."
    nodes:
      - { id: is, label: "Issue #1 (Feature)", x: 0.2, y: 1.2, w: 2.4, h: 0.9, style: mist }
      - { id: br, label: "feature/1-…", x: 2.9, y: 1.2, w: 2.2, h: 0.9, style: mist }
      - { id: mr, label: "MR (Closes #1)", x: 5.4, y: 1.2, w: 2.4, h: 0.9, style: accent }
      - { id: pl, label: "Pipeline", x: 8.1, y: 0.3, w: 1.9, h: 0.8, style: teal }
      - { id: rv, label: "Threads", x: 8.1, y: 2.1, w: 1.9, h: 0.8, style: teal }
      - { id: mg, label: "Merge", x: 10.3, y: 1.2, w: 1.4, h: 0.9, style: accent }
    edges:
      - [is, br]
      - [br, mr]
      - [mr, pl]
      - [mr, rv]
      - [pl, mg]
      - [rv, mg]
notes: |
  Settings → Merge requests → Merge checks: "Pipelines must succeed", "All threads must be resolved". Merge method: Fast-forward, to match ShopLite.
```

```slide
type: lab
label: Tasks
title: "Tasks 01–02: ShopLite on GitLab"
goal: One repository on two hosts, and one change through a GitLab merge request.
tasks:
  - "01: ed25519 key, agent, key on GitLab, ssh -T"
  - "01: empty project, remote gitlab, push main and tags"
  - "02: issue → branch → MR from template → pipeline"
  - "02: review thread, merge checks, merge"
starter: code/tasks/
done:
  - "check-remotes.mjs passes"
  - "MR link + green pipeline screenshot"
notes: |
  New GitLab.com accounts may have to verify their identity before CI runs on shared runners. Plan for it before class.
```

## How to download and install GitLab?

### Not on Windows

GitLab is built for Linux: a Rails application with PostgreSQL, Redis, Gitaly (Git storage), Sidekiq (background
jobs), Workhorse and nginx. It **doesn't run on Windows**, and GitLab has no plans to support it. Tutorials titled
"install GitLab on Windows 10" actually run it in a Linux virtual machine or in Docker; GitLab's documentation says
Docker Desktop for Windows isn't officially supported because of known volume-permission problems. On a Windows
laptop, the practical choices are: use **GitLab.com**; run GitLab in **Docker on WSL 2** for learning; or install it
on a **Linux server or VM** for real use.

### The supported ways

| Method | For | How |
|---|---|---|
| **Linux package** (Omnibus) | Most self-managed installations | One package with every component, for Ubuntu, Debian, RHEL-compatible, SUSE and others; `gitlab-ctl reconfigure` applies `/etc/gitlab/gitlab.rb` |
| **Docker** | Labs, small teams, quick tests | The same package in one container (`gitlab/gitlab-ce`), configured with `GITLAB_OMNIBUS_CONFIG` |
| **Kubernetes** (Helm chart, Operator) | Large, highly available installations | Components as separate services that scale |
| **GitLab Dedicated** | Companies that want isolation without running it | A single-tenant GitLab run by GitLab |

Requirements grow with users; for a few users, plan on **4 CPU cores and 8 GB of memory**, and SSD storage for
repositories. Self-managed means you also own **upgrades** (monthly releases; follow GitLab's upgrade path one step
at a time), **backups** (`gitlab-backup create`, plus the secrets in `/etc/gitlab`), **TLS**, **email**, and
**security patches** (patch releases fix vulnerabilities several times a month).

### GitLab CE in Docker, for a lab

`code/gitlab-self-managed/compose.yaml` runs GitLab CE 19.6 and a runner:

```yaml
services:
  gitlab:
    image: gitlab/gitlab-ce:19.6.3-ce.0
    hostname: localhost
    shm_size: 256m
    ports:
      - "127.0.0.1:8929:8929"     # web and Git over HTTP
      - "127.0.0.1:2224:22"       # Git over SSH
    environment:
      GITLAB_OMNIBUS_CONFIG: |
        external_url 'http://localhost:8929'
        gitlab_rails['gitlab_shell_ssh_port'] = 2224
        puma['worker_processes'] = 0          # smaller footprint for a laptop
    volumes:
      - gitlab-config:/etc/gitlab
      - gitlab-data:/var/opt/gitlab
  runner:
    image: gitlab/gitlab-runner:v19.6.0
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
```

```bash
docker compose up -d
docker compose ps                                    # wait for "healthy": 3–5 minutes
docker compose exec gitlab cat /etc/gitlab/initial_root_password
```

Sign in at http://localhost:8929 as `root`, change the password, create a normal user, create a project and push to
it (`ssh://git@localhost:2224/<you>/shoplite.git`). **Named volumes**, rather than folders from `C:\`, avoid the
Windows permission problems GitLab warns about. Everything from Course 11 applies: pinned image tags, ports bound to
`127.0.0.1`, volumes that survive `down`.

**Runners** execute CI jobs. GitLab.com provides shared runners; on your own GitLab you register one: Admin → CI/CD
→ Runners → New instance runner gives a `glrt-…` token, then `gitlab-runner register --url … --token … --executor
docker --docker-image node:26`. Each job then runs in a fresh `node:26` container started by the runner through
Docker.

::: deprecated "Install GitLab on Windows" and installing from source → the Linux package, Docker or GitLab.com
#### What it is
Guides that install GitLab "on Windows 10" (in fact in a hand-built Linux VM), and the old manual installation from
source: Ruby, Go, PostgreSQL, Redis and nginx installed and wired up one by one.

#### Why it's deprecated
GitLab has never supported Windows as a server. A source installation means upgrading every component by hand each
month; most "GitLab is broken after the upgrade" stories come from it.

#### What replaced it
The Linux package (Omnibus), which installs and upgrades every component together; the Docker image (the same
package); the Helm chart or Operator for Kubernetes; or GitLab.com and GitLab Dedicated, where GitLab runs it.

#### When you'll still see it
In older tutorials and long-lived company servers. Installation from source is still documented for unusual
platforms, but isn't recommended for anyone else.
:::

::: ar
GitLab مبني لنظام Linux: تطبيق Rails مع PostgreSQL و Redis و Gitaly و Sidekiq و nginx، ولا يعمل على Windows ولا خطط لدعمه، والدروس التي تقول "تثبيت GitLab على Windows 10" تشغّله في الحقيقة داخل آلة Linux افتراضية أو في Docker. الطرق المدعومة: حزمة Linux الشاملة (Omnibus) وهي الأكثر شيوعاً، وصورة Docker للتجربة والفرق الصغيرة، و Kubernetes للتثبيتات الكبيرة، أو GitLab Dedicated الذي تديره GitLab. ويحتاج لعدد قليل من المستخدمين نحو 4 أنوية و 8 جيجابايت من الذاكرة. والتثبيت الذاتي يعني أنك مسؤول عن الترقيات الشهرية خطوة بخطوة والنسخ الاحتياطي والتشفير والتحديثات الأمنية. وللتجربة نشغّل GitLab CE في Docker Compose بوحدات تخزين مسماة ومنافذ مربوطة بـ 127.0.0.1، ونسجّل runner لتشغيل وظائف CI.
:::

```slide
type: section
title: How to download and install GitLab?
subtitle: Not on Windows; the Linux package, Docker and Kubernetes; GitLab CE in Docker for a lab; runners
```

```slide
type: cards
title: "The supported ways"
cards:
  - title: "Linux package"
    text: "Most installations: every component, one package."
    icon: "⌂"
    color: teal
  - title: "Docker"
    text: "Labs and small teams: the same package, one container."
    icon: "▣"
  - title: "Kubernetes"
    text: "Large, highly available: Helm chart or Operator."
    icon: "☸"
  - title: "GitLab.com / Dedicated"
    text: "GitLab runs it for you."
    icon: "☁"
notes: |
  Never on Windows directly. On a Windows laptop: GitLab.com, Docker on WSL 2 to learn, a Linux VM or server for real use.
```

```slide
type: code
title: "GitLab CE in Docker"
lang: yaml
file: gitlab-self-managed/compose.yaml
steps:
  - caption: "**Pinned image, local ports**: web on 8929, SSH on 2224."
    code: |
      gitlab:
        image: gitlab/gitlab-ce:19.6.3-ce.0
        hostname: localhost
        ports:
          - "127.0.0.1:8929:8929"
          - "127.0.0.1:2224:22"
  - caption: "**Configuration** in GITLAB_OMNIBUS_CONFIG; **named volumes** for data."
    code: |
        environment:
          GITLAB_OMNIBUS_CONFIG: |
            external_url 'http://localhost:8929'
            gitlab_rails['gitlab_shell_ssh_port'] = 2224
            puma['worker_processes'] = 0
        volumes:
          - gitlab-config:/etc/gitlab
          - gitlab-data:/var/opt/gitlab
  - caption: "**Start, wait, sign in** as root."
    code: |
      docker compose up -d
      docker compose ps          # healthy after 3–5 minutes
      docker compose exec gitlab cat /etc/gitlab/initial_root_password
notes: |
  Start it before class: 8 GB of memory for Docker. Named volumes avoid the Windows permission issues GitLab warns about.
```

```slide
type: compare
title: "Running it yourself"
left:
  label: "You get"
  color: teal
  title: "Control"
  items:
    - "Code never leaves your servers"
    - "CE is free, no user limit"
    - "Your own runners, your own network"
right:
  label: "You own"
  color: accent
  title: "Operations"
  items:
    - "Monthly upgrades, one step at a time"
    - "Backups: gitlab-backup + /etc/gitlab"
    - "TLS, email, security patches"
notes: |
  For most student and startup teams, GitLab.com is cheaper once the hours spent operating a server are counted.
```

## Bitbucket vs GitHub vs GitLab

### Bitbucket

**Bitbucket** belongs to Atlassian, the company behind Jira and Confluence. Its strength is that integration:
branches, commits and pull requests appear on Jira issues, and a branch can be created from an issue. It comes as
**Bitbucket Cloud** (hosted) and **Bitbucket Data Center** (self-managed); CI is **Bitbucket Pipelines**
(`bitbucket-pipelines.yml`). The Free plan covers up to **five users** per workspace, with unlimited private
repositories, **50 build minutes** a month and 1 GB of large-file storage. Repositories have a 2 GB soft and 4 GB hard
size limit on every plan.

### The three side by side

| | GitHub | GitLab | Bitbucket |
|---|---|---|---|
| Owner | Microsoft (since 2018) | GitLab Inc. (public company) | Atlassian |
| Review | Pull request | Merge request | Pull request |
| CI/CD | Actions | GitLab CI/CD | Pipelines |
| Free tier | Unlimited repositories and collaborators; Actions free on public repositories, an allowance for private | 5 users per private group, 10 GiB per project, a small compute allowance | 5 users, 50 build minutes, 1 GB LFS |
| Self-managed | Enterprise Server (paid) | CE (free, open source), EE (paid) | Data Center (paid) |
| Planning | Issues, Projects | Issues, boards, epics (paid), roadmaps | Jira (separate product) |
| Strongest at | Community, open source, Actions marketplace, Copilot | One DevOps application; free self-hosting | Jira and Confluence integration |
| Command line | `gh` | `glab` | none official |

### Choosing

- **Open source, a portfolio, most new teams**: GitHub. Employers look at GitHub profiles, and most tools integrate
  with it first.
- **Code that must stay on company servers** (banks, government, defence), **no internet** (air-gapped), or one tool
  from planning to deployment: **GitLab self-managed**. CE costs nothing in licences.
- **A company already running Jira and Confluence**: **Bitbucket**, for the native links between code and issues.
- **Price at scale**: compare per-user prices *and* CI minutes; CI usually costs more than seats.

Moving between them is easy for the code (`git clone --mirror`, then `git push --mirror` to the new host) and harder
for everything around it: CI files must be rewritten, and issues, reviews and permissions need the platform's
importer. All three can import from the other two.

::: deprecated Bitbucket Server → Bitbucket Data Center or Cloud
#### What it is
Bitbucket Server (formerly Stash), Atlassian's self-hosted Bitbucket with a one-off "server" licence.

#### Why it's deprecated
Atlassian ended support for all its Server products on 15 February 2024; Bitbucket 8.14 was the last release for
Server licences.

#### What replaced it
Bitbucket Data Center (self-managed, subscription) or Bitbucket Cloud. Unlike Atlassian's other Data Center
products, which reach end of life in March 2029, Bitbucket Data Center continues.

#### When you'll still see it
Unpatched internal servers in companies that haven't migrated: a security risk for source code.
:::

::: deprecated Mercurial on Bitbucket → Git
#### What it is
Bitbucket began in 2008 as a host for Mercurial, a distributed version control system similar to Git.

#### Why it's deprecated
By 2020 almost every repository used Git; Bitbucket removed Mercurial support that year and deleted the remaining
Mercurial repositories.

#### What replaced it
Git on every host. Old Mercurial histories can be converted with tools such as `hg-fast-export`.

#### When you'll still see it
A few long-lived projects still use Mercurial on their own servers or on other hosts; Bitbucket isn't one of them.
:::

::: ar
Bitbucket من شركة Atlassian صاحبة Jira و Confluence، وقوته في هذا التكامل: تظهر الفروع والـ commits وطلبات الدمج على مهام Jira. يأتي سحابياً (Cloud) أو ذاتي الإدارة (Data Center)، و CI فيه هو Bitbucket Pipelines، وخطته المجانية حتى خمسة مستخدمين مع 50 دقيقة بناء شهرياً. وعند المقارنة: GitHub الأقوى في المجتمع والمصادر المفتوحة و Actions، و GitLab تطبيق واحد لدورة DevOps كاملة مع استضافة ذاتية مجانية، و Bitbucket الأنسب لمن يستخدم Jira. نختار GitHub لمعظم الفرق الجديدة والمشاريع المفتوحة، و GitLab الذاتي حين يجب أن يبقى الكود على خوادم الشركة، و Bitbucket لشركة تعمل بـ Jira. ونقل الكود بين الخدمات سهل بالأمر git push --mirror، أما نقل ما حوله من CI والمهام والصلاحيات فيحتاج جهداً أكبر.
:::

```slide
type: section
title: Bitbucket vs GitHub vs GitLab
subtitle: Bitbucket and Jira, the three side by side, choosing, and moving between them
```

```slide
type: cards
title: "Three platforms, three strengths"
cards:
  - title: "GitHub"
    text: "Community, open source, Actions marketplace, Copilot."
    icon: "◎"
  - title: "GitLab"
    text: "One DevOps application; free, open-source self-hosting."
    icon: "◆"
    color: teal
  - title: "Bitbucket"
    text: "Native links with Jira and Confluence."
    icon: "⌂"
notes: |
  examples/comparison.md has the full table. Free tiers as published in December 2026: check before choosing.
```

```slide
type: compare
title: "Free tiers, December 2026"
left:
  label: "GitHub"
  color: mist
  title: "Unlimited collaborators"
  items:
    - "Unlimited public and private repositories"
    - "Actions free on public repositories"
    - "A monthly allowance for private ones"
right:
  label: "GitLab · Bitbucket"
  color: teal
  title: "Five users"
  items:
    - "GitLab: 5 per private group, 10 GiB per project"
    - "Bitbucket: 5 per workspace, 50 build minutes"
    - "Self-managed: GitLab CE free; Bitbucket DC paid"
notes: |
  For a 12-person team, GitLab and Bitbucket free tiers don't fit; GitHub's does, or GitLab CE self-hosted.
```

```slide
type: diagram
title: "Choosing a host"
steps:
  - caption: "Start from the constraint that can't move."
    nodes:
      - { id: q1, label: "Must the code stay on our servers?", x: 0.2, y: 0.3, w: 5.0, h: 0.8, style: accent }
      - { id: a1, label: "GitLab self-managed (or Bitbucket DC)", x: 6.2, y: 0.3, w: 5.5, h: 0.8, style: teal }
      - { id: q2, label: "Already on Jira and Confluence?", x: 0.2, y: 1.5, w: 5.0, h: 0.8, style: accent }
      - { id: a2, label: "Bitbucket Cloud", x: 6.2, y: 1.5, w: 5.5, h: 0.8, style: teal }
      - { id: q3, label: "Otherwise", x: 0.2, y: 2.7, w: 5.0, h: 0.8, style: mist }
      - { id: a3, label: "GitHub (or GitLab.com)", x: 6.2, y: 2.7, w: 5.5, h: 0.8, style: teal }
    edges:
      - [q1, a1]
      - [q2, a2]
      - [q3, a3]
notes: |
  Then compare CI minutes, not just seats. Moving the code later is git push --mirror; moving CI and issues is the real cost.
```

```slide
type: lab
label: Homework
title: "Homework: ShopLite on two hosts"
goal: Green on GitHub and GitLab, compared, and a recommendation for a real client.
tasks:
  - "check-remotes.mjs passes"
  - "Green pipelines on both; docs/ci-comparison.md"
  - "One feature through a GitLab MR"
  - "docs/hosting-choice.md for a 12-person bank supplier"
starter: code/homework/
done:
  - "Two repository links, the MR, two documents"
notes: |
  The client must keep code on the bank's servers and uses Jira: a good answer weighs GitLab self-managed against Bitbucket Data Center.
```

## Homework and Self-Study

**Homework: ShopLite on GitHub and GitLab** (`code/homework/`). Finish task 01 so both hosts have the same `main` and
tags; make ShopLite's pipeline green on GitHub Actions and GitLab CI and write `docs/ci-comparison.md` mapping each
Actions idea to GitLab's (workflow/pipeline, job, step/script, `needs`, cache, artifacts, triggers, secrets); take one
feature through a GitLab merge request (task 02) and push the same `main` to GitHub; and recommend a host for a
12-person Alexandria company that builds for a bank that requires the code on its own servers and already uses Jira,
in `docs/hosting-choice.md`.

**Self-study** (`13-git/self-study/`): the activity sheet installs Git, creates a GitHub repository and practises the
commands of both sessions; `node self-check.mjs <repository>` checks it.

::: mistakes
- Sharing the private key (`id_ed25519`) instead of the public one (`.pub`), or committing it.
- A key without a passphrase on a shared or portable computer.
- Answering `yes` to an unknown host key without checking the fingerprint.
- Creating the GitLab project with a README, then fighting "unrelated histories" on the first push.
- Typing an account password for Git over HTTPS instead of a personal access token.
- Trying to install GitLab "on Windows"; running a self-managed GitLab nobody upgrades or backs up.
- GitLab on a laptop with 4 GB for Docker: it crashes during start-up.
- Assuming GitHub's terms on GitLab ("PR", "organization") when reading its documentation.
- Choosing a host by habit rather than by the team's constraints (data location, Jira, budget, CI minutes).
:::

::: discussion
1. Why would a bank choose GitLab self-managed over GitHub Enterprise Cloud? What does it cost them in people?
2. ShopLite lives on GitHub and GitLab. Which one is the source of truth, and how do you stop them drifting apart?
3. Is "one application for everything" (GitLab) better than the best tool for each job (GitHub + Jira + …)? When?
4. What would you check before trusting a host key fingerprint on the first SSH connection?
5. GitLab Free limits private groups to five users. How would a 12-person student project manage?
6. What breaks when you move a project from GitHub to GitLab, apart from the code?
:::

::: quiz
1. What does "open core" mean for GitLab?
2. Name two ways to use GitLab and who runs each.
3. What does GitLab call a pull request, an organization and a repository?
4. In which file is GitLab CI configured, and what are stages and jobs?
5. What do GitHub Actions' `uses:` steps correspond to in GitLab?
6. Which command creates a modern SSH key, and which file do you give to GitLab?
7. What does the SSH agent do?
8. How do you test that GitLab accepts your key?
9. How do you add GitLab as a second remote and push to it?
10. Why create the GitLab project without a README when you're pushing an existing repository?
11. What replaces a password for Git over HTTPS on GitLab?
12. Which merge checks stop a broken change from being merged on GitLab?
13. Why can't you install GitLab on Windows, and what are the alternatives?
14. Name the supported installation methods for GitLab self-managed.
15. What are you responsible for when you self-manage GitLab?
16. Why does the Docker lab use named volumes rather than folders from `C:\`?
17. What is a runner?
18. What is Bitbucket's main strength, and what is its CI called?
19. What happened to Bitbucket Server?
20. Which host would you recommend for a team that must keep code on its own servers, and why?
21. How do you move a repository, with every branch and tag, to another host?
:::

::: answers
1. The core (Community Edition) is open source and free; paid tiers of the Enterprise Edition add features on top.
2. GitLab.com, run by GitLab; GitLab Self-Managed, run by you on your own servers or cloud (and GitLab Dedicated, run by GitLab for one customer).
3. Merge request, group (with subgroups), project.
4. `.gitlab-ci.yml` at the project root; stages run in order, jobs are units of work (shell scripts) that run in parallel within a stage, each in a fresh container on a runner.
5. Mostly shell commands in `script:`, and reusable templates or CI/CD Catalog components pulled in with `include:`.
6. `ssh-keygen -t ed25519 -C "you@example.com"`; the public key, `id_ed25519.pub`.
7. It holds your unlocked private key in memory, so you type the passphrase once per session.
8. `ssh -T git@gitlab.com`, which answers "Welcome to GitLab, @you!".
9. `git remote add gitlab git@gitlab.com:<you>/shoplite.git`, then `git push -u gitlab main` (and `git push gitlab --tags`).
10. A README creates a first commit on GitLab that your repository doesn't have, so the push is refused as unrelated history.
11. A personal access token with repository scopes and an expiry (stored by Git Credential Manager), or SSH.
12. "Pipelines must succeed" and "All threads must be resolved" (plus protected branches and, on paid tiers, required approvals).
13. GitLab is built only for Linux and has no plans to support Windows; use GitLab.com, Docker (on WSL 2, for learning), or a Linux server or VM.
14. The Linux package (Omnibus), the Docker image, Kubernetes (Helm chart or Operator); or GitLab Dedicated.
15. Upgrades along GitLab's upgrade path, backups (including `/etc/gitlab`), TLS, email, security patches and capacity.
16. GitLab's documentation warns of file-permission problems with Docker Desktop for Windows; named volumes live inside Docker's Linux VM and avoid them.
17. A program that picks up CI jobs and runs them, usually each in a fresh container.
18. Its integration with Jira and Confluence; Bitbucket Pipelines.
19. Atlassian ended support for it on 15 February 2024; customers moved to Bitbucket Data Center or Cloud.
20. GitLab self-managed (CE or EE): the code stays on the company's servers, CE has no licence cost, and CI, registry and planning come in the same application (Bitbucket Data Center if the company is committed to Jira).
21. `git clone --mirror <old>` then, inside it, `git push --mirror <new>`.
:::

```slide
type: quiz
question: "What does GitLab call a pull request?"
options:
  - "A merge request"
  - "A push request"
  - "A pipeline"
  - "A change list"
answer: 0
explain: "Same idea: a branch reviewed and checked before it's merged."
```

```slide
type: quiz
question: "Which file do you add to GitLab's SSH keys?"
options:
  - "id_ed25519"
  - "known_hosts"
  - "id_ed25519.pub"
  - ".gitconfig"
answer: 2
explain: "The public key. The private key never leaves your computer."
```

```slide
type: quiz
question: "A client asks you to install GitLab on their Windows 10 server. What do you recommend?"
options:
  - "Install it from source on Windows"
  - "A Linux server or VM with the Linux package, or GitLab.com"
  - "Run it in Docker Desktop on the Windows server"
  - "Use Mercurial instead"
answer: 1
explain: "GitLab doesn't support Windows; Docker Desktop for Windows isn't officially supported either."
```

```slide
type: recap
items:
  - "GitLab: one DevOps application, open core, GitLab.com or self-managed"
  - "Merge requests, groups, projects, .gitlab-ci.yml, runners, glab"
  - "Windows: ed25519 key, SSH agent, key on GitLab, ssh -T, a second remote"
  - "A merge request with templates, a pipeline and merge checks"
  - "Install GitLab on Linux: package, Docker, Kubernetes; never Windows; you own upgrades and backups"
  - "Bitbucket for Jira teams; choose by the constraint that can't move"
notes: |
  Next course: the capstone. ShopLite's milestone 9 is complete: documented, tested, in Docker, on GitHub and GitLab.
```
