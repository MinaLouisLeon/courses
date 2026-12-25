---
track: React Track
course: "Getting Started with Git and GitHub"
courseShort: Git
courseNo: "13"
session: 1
title: Git and GitHub
subtitle: Install Git, understand how it stores history, use it every day, and work as a team on GitHub
glyph: "⎇"
version: "1.0"
objectives:
  - Install and configure Git on Windows, macOS or Linux, including name, email, default branch and line endings
  - Explain how Git stores history - snapshots, blobs, trees, commits, branches as pointers, the three areas
  - Use the everyday commands - status, add, commit, log, diff, branch, switch, merge, rebase, stash, tag
  - Undo safely - amend, restore, revert, reset and reflog - and know which ones rewrite history
  - Find the cause of a bug in history with log, blame and bisect
  - Work on GitHub - repositories, SSH and tokens, pull requests, reviews, issues, branch protection, releases
  - Use GitHub from the terminal with gh, and follow GitHub flow with Conventional Commits
prerequisites:
  - "A terminal: PowerShell 7 or Git Bash on Windows, Terminal on macOS or Linux"
  - "Course 12: ShopLite's CI on GitHub Actions"
  - "A free GitHub account"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/katas/` and `code/scripts/kata.mjs`: five practice repositories built in a known state, each with a checker"
  - "`code/examples/`: Git's internals shown live, a cheat sheet, `gh` commands, team workflows, `.gitignore` and `.gitattributes` starters"
  - "`code/solutions/`: worked solutions; `node scripts/selftest.mjs` runs them all"
  - "`code/homework/`: ShopLite's team workflow on GitHub (milestone 9, part 2)"
  - "`13-git/self-study/`: the self-study activity sheet and its checker"
outline:
  - Introduction and Installation of Git
  - How Git Version Control Works?
  - Useful Git Commands and Basic Concepts
  - Introduction to GitHub
  - List of useful GitHub Commands
flow:
  - "What version control is for; centralized vs distributed; installing Git; first configuration"
  - "Snapshots, not differences; blobs, trees, commits; branches and HEAD as pointers; working tree, index, repository (example 01)"
  - "The daily loop; history (kata 02); branches and merging (kata 03); rebasing; undoing (kata 04); stash; tags; .gitignore and .gitattributes; kata 01"
  - "Git vs GitHub; repositories, SSH and tokens; pull requests and reviews; issues; Actions; branch protection; releases; GitHub flow"
  - "gh for repositories, issues, pull requests, CI and releases; remotes; kata 05; homework"
titleNotes: |
  Every course in this track has used Git quietly: cloning starters, committing homework, CI on pushes. Today it gets
  the attention it deserves. Git is the tool every developer uses every hour, and GitHub is where most teams meet.
  ShopLite finishes milestone 9 with the workflow a professional team would use.
agendaNotes: |
  Five topics from the outline. Most of the time is hands-on: five katas build small repositories in a known state
  (with teammates' commits, conflicts, mistakes and a pretend GitHub) and check what the student did. Install Git on
  every machine before class, and run node scripts/selftest.mjs once on the classroom computer.
---

# Git and GitHub

Version control records every change to a project: what changed, who changed it, when, and why. It lets several
people change the same code at the same time and combine their work. It lets anyone go back to any earlier version,
find which change introduced a bug, and try ideas on a branch without risking the working version.

**Git** is the version control system almost every team uses today. It runs on your computer and keeps the whole
history in a hidden `.git` folder. **GitHub** is a website that hosts Git repositories and adds what teams need around
them: pull requests and code review, issues, CI with Actions, releases and permissions.

This session goes from installing Git, through how it stores history (which makes every command easier to
understand), to the commands you'll use every day, and then to working as a team on GitHub, in the browser and with
its command-line tool `gh`. Five katas, small repositories built in a known state with a checker each, give hands-on
practice with real situations: reading a teammate's history, resolving a conflict, undoing mistakes, catching up
with the team and releasing.

::: ar
التحكم في الإصدارات (version control) يسجل كل تغيير في المشروع: ماذا تغيّر ومن غيّره ومتى ولماذا، ويسمح لعدة أشخاص بتعديل الكود نفسه في الوقت نفسه ثم دمج أعمالهم، والعودة إلى أي إصدار سابق، ومعرفة التغيير الذي أدخل خطأً ما، وتجربة الأفكار على فرع (branch) دون المخاطرة بالنسخة العاملة. Git هو نظام التحكم في الإصدارات الذي تستخدمه أغلب الفرق اليوم، ويعمل على جهازك ويحفظ التاريخ كاملاً في مجلد ‎.git‎ مخفي. أما GitHub فموقع يستضيف مستودعات Git ويضيف ما تحتاجه الفرق: طلبات الدمج (pull requests) ومراجعة الكود والمهام (issues) و CI عبر Actions والإصدارات والصلاحيات. نبدأ بتثبيت Git، ثم كيف يخزن التاريخ، ثم الأوامر اليومية، ثم العمل كفريق على GitHub من المتصفح ومن الطرفية بالأداة gh، مع خمسة تمارين عملية (katas) لكل منها مدقق تلقائي.
:::

```slide
type: cards
title: "Today: Git every day, GitHub as a team"
cards:
  - title: "Install"
    text: "Git on any computer, configured once."
    icon: "⤓"
  - title: "Understand"
    text: "Snapshots, commits and branches as pointers."
    icon: "◉"
    color: teal
  - title: "Use"
    text: "The daily loop, branches, merging, undoing."
    icon: "⎇"
  - title: "Collaborate"
    text: "Pull requests, reviews, protection, releases."
    icon: "⇄"
    color: teal
notes: |
  Ask who has lost work to a "final_v2_really_final.zip" folder. That's the problem version control solved before Git existed.
```

## Introduction and Installation of Git

### What version control is for

Without version control, teams email zip files, overwrite each other's changes, and can't answer "what did this
page look like last Tuesday?". A version control system keeps a **repository**: every saved version of every file,
with who saved it, when, and a message saying why. On top of that it gives you:

- **History**: any earlier version, and the exact change that introduced a line ("who wrote this, and why?").
- **Branches**: parallel lines of work, so a half-finished feature never breaks the working version.
- **Merging**: combining people's work automatically when it doesn't overlap, and showing exactly where it does.
- **A safety net**: a mistake can be undone; nothing committed is easily lost.

**Centralized** systems (CVS, Subversion) keep the history on one server; you check out the latest files and need
the server for almost everything. **Distributed** systems (Git, Mercurial) give every clone the **whole history**:
committing, branching, looking at history and comparing versions are local and instant, you can work offline, and
every clone is a backup. A server such as GitHub is just one clone the team agrees to share.

Git was written by Linus Torvalds in 2005 for the Linux kernel, designed to be fast, to handle thousands of
contributors, and to make branching cheap. It's open source and maintained by a large community; the current release
in December 2026 is 2.98, and Git 3.0 is approaching (see the box below).

### Installing Git

| System | How |
|---|---|
| Windows | `winget install Git.Git`, or the installer from git-scm.com. It brings **Git Bash** (a Bash terminal), Git Credential Manager and OpenSSH |
| macOS | `xcode-select --install` (Apple's Git), or `brew install git` for the latest |
| Linux | `sudo apt install git` (Debian, Ubuntu), `sudo dnf install git` (Fedora) |

The Windows installer asks many questions; the defaults are fine except for these:

| Question | Choose | Why |
|---|---|---|
| Default editor | Visual Studio Code | Vim confuses beginners when Git opens an editor for a message |
| Name of the initial branch | Override: `main` | The default from Git 3.0, and GitHub's default since 2020 |
| Line ending conversions | Checkout Windows-style, commit Unix-style | The repository keeps LF; your editor gets what Windows tools expect |
| Credential helper | Git Credential Manager | Signs in to GitHub through the browser and stores the token safely |

Check: `git --version`. Then tell Git who you are, once per computer:

```bash
git config --global user.name "Salma Adel"
git config --global user.email "salma@example.com"      # GitHub can give you a private no-reply address
git config --global init.defaultBranch main
git config --global pull.rebase true                     # explained under "Rebasing"
git config --list --show-origin                          # every setting, and the file it comes from
```

Settings live at three levels: `--system` (the computer), `--global` (your user: `~/.gitconfig`) and `--local` (one
repository: `.git/config`). The most specific wins, so a work repository can use your work email.

**Tools on top of Git.** VS Code's Source Control panel, GitHub Desktop, GitKraken and JetBrains IDEs all run the same
Git underneath. Learn the commands first: they work everywhere, every tutorial uses them, and the graphical tools make
sense once you know what they're doing.

::: deprecated `master` as the default branch name → `main`
#### What it is
`git init` has named the first branch `master` since 2005, and countless tutorials assume it.

#### Why it's deprecated
The name's origin is a term many find offensive, and it says nothing about the branch's role. GitHub, GitLab and
Bitbucket switched their defaults to `main` in 2020–2021. Git 2.52 declared that `git init` will use `main` from
Git 3.0.

#### What replaced it
`main`. Until Git 3.0, set `git config --global init.defaultBranch main`. An existing repository can rename its
branch with `git branch -m master main` and change the default branch in the host's settings.

#### When you'll still see it
In older repositories and tutorials, and in scripts that assume `origin/master`. Read `git remote show origin` to
see a repository's real default branch.
:::

::: deprecated Git 2's SHA-1 object names and file-based refs → Git 3.0
#### What it is
Git names every object by its SHA-1 hash (40 hexadecimal characters) and has stored each branch as a small file in
`.git/refs/`.

#### Why it's changing
SHA-1 has practical collision attacks. Storing thousands of refs as files is slow and fragile on some file systems.

#### What replaces it
Git 3.0 plans SHA-256 object names (64 characters) for new repositories, the "reftable" format for refs, `main` as the
default branch, Rust as a build requirement, and the removal of long-deprecated commands. Git jumped from 2.56 to 2.98
in December 2026 to signal that 3.0 is close.

#### When you'll still see it
Everywhere, for years: existing repositories keep SHA-1, and hosting sites must support both. Nothing in the daily
commands changes; scripts that assume 40-character hashes or read `.git/refs/` files directly will need updating.
:::

::: ar
بدون التحكم في الإصدارات تتبادل الفرق ملفات مضغوطة وتلغي تعديلات بعضها. المستودع (repository) يحفظ كل إصدار مع اسم صاحبه ووقته ورسالة تشرح السبب، ويقدم التاريخ والفروع والدمج وشبكة أمان للتراجع. الأنظمة المركزية مثل Subversion تحفظ التاريخ على خادم واحد، أما الأنظمة الموزعة مثل Git فتعطي كل نسخة التاريخ كاملاً، فيعمل كل شيء محلياً وبسرعة حتى دون إنترنت. نثبّت Git على Windows عبر winget أو المثبّت الرسمي الذي يضيف Git Bash، ونختار VS Code محرراً و main اسماً للفرع الأول وتحويل نهايات الأسطر المناسب و Git Credential Manager، ثم نضبط الاسم والبريد مرة واحدة لكل جهاز بالأمر git config --global. ويقترب Git 3.0 الذي سيجعل main الاسم الافتراضي و SHA-256 للبصمات.
:::

```slide
type: section
title: Introduction and Installation of Git
subtitle: What version control gives a team, centralized vs distributed, installing and configuring Git
```

```slide
type: compare
title: "Centralized or distributed?"
left:
  label: "Centralized"
  color: mist
  title: "Subversion, CVS"
  items:
    - "One server has the history"
    - "Commit, log, branch: need the server"
    - "The server is a single point of failure"
right:
  label: "Distributed"
  color: teal
  title: "Git"
  items:
    - "Every clone has the whole history"
    - "Commit, log, branch: local, instant, offline"
    - "GitHub is the clone the team agrees to share"
notes: |
  Git was written by Linus Torvalds in 2005 for the Linux kernel: thousands of contributors, so branching and merging had to be cheap.
```

```slide
type: code
title: "Install and configure, once"
lang: bash
file: examples/cheatsheet.md
steps:
  - caption: "**Install**: winget on Windows (brings Git Bash and the credential manager), brew or apt elsewhere."
    code: |
      winget install Git.Git          # Windows
      brew install git                # macOS
      sudo apt install git            # Debian, Ubuntu
      git --version
  - caption: "**Who you are**, the default branch, and how pulls behave."
    code: |
      git config --global user.name "Salma Adel"
      git config --global user.email "salma@example.com"
      git config --global init.defaultBranch main
      git config --global pull.rebase true
      git config --list --show-origin
notes: |
  Walk through the Windows installer's four choices that matter: editor, initial branch, line endings, credential manager.
```

## How Git Version Control Works?

### Snapshots, not differences

Git doesn't store a list of changes; each **commit** is a **snapshot** of the whole project at that moment. To stay
small, it stores each distinct file content once and reuses it in every snapshot where the file didn't change.
Everything Git stores is an **object**, named by a hash of its content:

| Object | Contains | Example |
|---|---|---|
| **Blob** | A file's contents (not its name) | `# ShopLite\n` → `55218f0…` |
| **Tree** | A folder: names → blobs and subtrees, with permissions | `README.md → 55218f0`, `src/ → cb90e17` |
| **Commit** | One tree (the snapshot), parent commit(s), author, committer, date, message | `tree 8104672… parent 88aeb01…` |
| **Tag** (annotated) | A name for a commit, with tagger, date and message | `v1.1.0` |

Because names come from content, the same file has the same name on every computer, any change to any file changes
its tree, the commit, and every commit after it, so history can't be altered silently, and two repositories can tell
exactly which objects the other is missing. `node examples/01-inside-git.mjs` builds a repository and prints these
objects with `git cat-file -p`.

### Branches and HEAD are pointers

A **branch** is a name pointing at one commit, nothing more: creating one writes a few bytes, which is why Git
encourages many short-lived branches. When you commit, the current branch moves forward to the new commit. **HEAD**
says where you are: usually "on branch main" (HEAD → main → a commit). If HEAD points at a commit directly ("detached
HEAD", for instance after `git switch --detach v1.0.0` or during `git bisect`), new commits belong to no branch until
you create one.

History is a graph: each commit points at its parent; a **merge commit** has two parents. `git log --graph --oneline
--all` draws it.

### The three areas

| Area | Is | Commands that move work between areas |
|---|---|---|
| **Working tree** | The files you edit | `git restore <file>` throws away edits |
| **Index** (staging area) | The next commit, being prepared | `git add` stages; `git restore --staged` unstages |
| **Repository** (`.git`) | Every commit | `git commit` records the index as a snapshot |

The index lets one messy afternoon become several clean commits: stage only the related changes (`git add -p` picks
them piece by piece), commit, then stage the next group. `git status` always says which files are in which area.

### Local and remote

`git clone` copies a repository with its entire history and records where it came from as the **remote** `origin`.
Your copy has **remote-tracking branches** (`origin/main`): read-only bookmarks of where the remote's branches were the
last time you talked to it. `git fetch` updates them; `git pull` fetches and then integrates into your branch;
`git push` sends your commits and moves the remote's branch. Nothing happens on the server until you push.

::: ar
لا يخزن Git قائمة بالتغييرات، بل يحفظ كل commit لقطة (snapshot) كاملة للمشروع، ويحفظ محتوى كل ملف مرة واحدة ويعيد استخدامه في اللقطات التي لم يتغير فيها. كل ما يخزنه Git كائن (object) اسمه بصمة (hash) لمحتواه: الـ blob محتوى ملف، والـ tree مجلد يربط الأسماء بالكائنات، والـ commit يشير إلى tree وإلى الـ commit السابق مع اسم الكاتب والتاريخ والرسالة. ولأن الاسم مشتق من المحتوى فإن أي تعديل في الماضي يغير كل ما بعده، فلا يمكن تغيير التاريخ خلسة. الفرع (branch) مجرد اسم يشير إلى commit واحد ويتقدم مع كل commit جديد، و HEAD يحدد موقعك الحالي. وهناك ثلاث مناطق: مجلد العمل (working tree) ومنطقة التجهيز (index) والمستودع، وننقل التغييرات بينها بالأوامر add و commit و restore. والنسخة البعيدة (remote) مثل origin لا تتغير إلا عند تنفيذ push.
:::

```slide
type: section
title: How Git Version Control Works?
subtitle: Snapshots, objects named by their content, branches as pointers, and the three areas
```

```slide
type: diagram
title: "A commit is a snapshot"
steps:
  - caption: "**Blobs** hold file contents, **trees** hold folders, a **commit** points at one tree and its parent."
    nodes:
      - { id: c2, label: "commit c0adb86: Add the far fee", x: 0.3, y: 0.3, w: 3.9, h: 0.8, style: accent }
      - { id: c1, label: "commit 88aeb01: Add the README…", x: 0.3, y: 2.3, w: 3.9, h: 0.8, style: mist }
      - { id: t2, label: "tree 76ca830", x: 4.9, y: 0.3, w: 2.6, h: 0.8, style: teal }
      - { id: rd, label: "blob 55218f0: README.md", x: 8.2, y: 0.3, w: 3.5, h: 0.8, style: mist }
      - { id: dl, label: "blob: src/delivery.js (new)", x: 8.2, y: 1.3, w: 3.5, h: 0.8, style: mist }
    edges:
      - [c2, c1]
      - [c2, t2]
      - [t2, rd]
      - [t2, dl]
notes: |
  Run node examples/01-inside-git.mjs: README.md's blob has the same hash in both commits. Unchanged files are stored once.
```

```slide
type: diagram
title: "Branches and HEAD are pointers"
steps:
  - caption: "**A branch is a name for a commit.** Creating one copies nothing."
    nodes:
      - { id: a, label: "A", x: 0.6, y: 1.4, w: 1.4, h: 0.8, style: mist }
      - { id: b, label: "B", x: 2.8, y: 1.4, w: 1.4, h: 0.8, style: mist }
      - { id: c, label: "C", x: 5.0, y: 1.4, w: 1.4, h: 0.8, style: mist }
      - { id: main, label: "main", x: 4.9, y: 0.2, w: 1.6, h: 0.7, style: accent }
      - { id: feat, label: "feature/freeship", x: 4.4, y: 2.6, w: 2.6, h: 0.7, style: teal }
      - { id: head, label: "HEAD", x: 7.3, y: 0.2, w: 1.4, h: 0.7, style: mist }
    edges:
      - [b, a]
      - [c, b]
      - [main, c]
      - [feat, c]
      - [head, main]
  - caption: "**Commit on a branch**: only that branch moves. HEAD follows the branch you're on."
    nodes:
      - { id: a, label: "A", x: 0.6, y: 1.4, w: 1.4, h: 0.8, style: mist }
      - { id: b, label: "B", x: 2.8, y: 1.4, w: 1.4, h: 0.8, style: mist }
      - { id: c, label: "C", x: 5.0, y: 1.4, w: 1.4, h: 0.8, style: mist }
      - { id: d, label: "D", x: 7.4, y: 2.6, w: 1.4, h: 0.8, style: teal }
      - { id: main, label: "main", x: 4.9, y: 0.2, w: 1.6, h: 0.7, style: accent }
      - { id: feat, label: "feature/freeship", x: 9.0, y: 2.6, w: 2.6, h: 0.7, style: teal }
      - { id: head, label: "HEAD", x: 9.6, y: 1.4, w: 1.4, h: 0.7, style: mist }
    edges:
      - [b, a]
      - [c, b]
      - [d, c]
      - [main, c]
      - [feat, d]
      - [head, feat]
notes: |
  git switch feature/freeship moves HEAD; git commit moves the branch HEAD is on. A detached HEAD points at a commit directly.
```

```slide
type: diagram
title: "The three areas"
steps:
  - caption: "Edit in the working tree, **stage** what belongs together, **commit** the staged snapshot."
    nodes:
      - { id: w, label: "Working tree: your files", x: 0.3, y: 1.2, w: 3.4, h: 0.9, style: mist }
      - { id: i, label: "Index: the next commit", x: 4.2, y: 1.2, w: 3.4, h: 0.9, style: accent }
      - { id: r, label: "Repository: every commit", x: 8.1, y: 1.2, w: 3.5, h: 0.9, style: teal }
    edges:
      - [w, i]
      - [i, r]
  - caption: "**Back the other way**: `git restore --staged` unstages; `git restore` throws an edit away."
    nodes:
      - { id: w, label: "Working tree: your files", x: 0.3, y: 1.2, w: 3.4, h: 0.9, style: mist }
      - { id: i, label: "Index: the next commit", x: 4.2, y: 1.2, w: 3.4, h: 0.9, style: accent }
      - { id: r, label: "Repository: every commit", x: 8.1, y: 1.2, w: 3.5, h: 0.9, style: teal }
      - { id: u, label: "restore --staged", x: 4.2, y: 2.6, w: 3.4, h: 0.7, style: mist }
      - { id: x, label: "restore: edit gone", x: 0.3, y: 2.6, w: 3.4, h: 0.7, style: mist }
    edges:
      - [i, w]
      - [r, i]
notes: |
  git status names the area of every changed file. Read it before every commit; it also prints the command to undo.
```

```slide
type: compare
title: "Your clone and the remote"
left:
  label: "Your computer"
  color: teal
  title: "main, origin/main"
  items:
    - "origin/main: where GitHub's main was at the last fetch"
    - "Commits are local until you push"
    - "git fetch updates origin/*, changes nothing of yours"
right:
  label: "GitHub"
  color: accent
  title: "origin"
  items:
    - "One clone the team shares"
    - "git push moves its branch"
    - "git pull = fetch + merge or rebase"
notes: |
  git log --oneline origin/main..main lists commits you haven't pushed; main..origin/main lists the ones you haven't pulled.
```

## Useful Git Commands and Basic Concepts

### The daily loop

```bash
git status                       # what changed, what's staged, which branch
git diff                         # the changes not staged yet
git add src/cart.ts              # stage a file (git add -p: choose pieces)
git diff --staged                # exactly what the commit will contain
git commit -m "Add the wishlist count to the header"
git log --oneline --graph        # the history so far
git push                         # share it
```

A good commit does **one thing**, compiles and passes its tests, and has a message that says **what** it does in the
imperative ("Add", "Fix", "Remove"), in 72 characters or fewer, with a body saying **why** when that isn't obvious.
Teams often use **Conventional Commits**: `feat(cart): add the wishlist count`, `fix(checkout): round WELCOME10`.

**What not to commit** goes in `.gitignore`: `node_modules/` (installed from the lock file), build output (`dist/`,
`coverage/`), and above all secrets (`.env`). Commit a `.env.example` with placeholders instead. `.gitattributes` makes
line endings consistent across Windows, macOS and Linux (`* text=auto eol=lf`), so diffs don't show every line changed
when someone saves on Windows. `examples/` has starters for both.

### Reading history

| Question | Command |
|---|---|
| What happened recently? | `git log --oneline --graph --all` |
| What did this commit change? | `git show <commit>` |
| What changed in this file, and when? | `git log -p -- <file>` |
| Who last changed each line, in which commit? | `git blame <file>` |
| When was this text added or removed? | `git log -S "NEAR_FEE = 60"` |
| How does it differ from last week's version? | `git diff HEAD~5 -- <file>`, `git diff v1.0.0 main` |
| Which commit broke it? | `git bisect`: mark a good and a bad commit; Git checks out the middle until it finds the first bad one; `git bisect run <test>` automates it |

Kata 02 uses all of them: nine commits by three people, and a test that fails. `git bisect run node test.mjs` finds
the culprit in three steps: a "refactoring" commit that also changed `>=` to `>`.

### Branches and merging

```bash
git switch -c feature/freeship   # create a branch and move to it
# …commits…
git switch main
git merge feature/freeship       # bring its commits into main
git branch -d feature/freeship   # delete it once merged
```

If `main` hasn't moved since the branch started, the merge is a **fast-forward**: `main` just moves to the branch's
tip. If both moved, Git creates a **merge commit** with two parents. If both changed the same lines, Git stops with a
**conflict** and marks the file:

```text
<<<<<<< HEAD
  if (code === "FREESHIP") return 0;
=======
export const couponDiscount = …
>>>>>>> feature/welcome10
```

Edit the file to the correct result (often both sides), delete the markers, run the tests, then `git add` the file and
`git commit`. `git merge --abort` returns to how things were before the merge. VS Code shows conflicts with
"Accept Current / Incoming / Both" buttons; the decision is still yours. Kata 03 is a conflict between two features
that must both survive.

### Rebasing

`git rebase main` (on your branch) replays your commits on top of the latest `main`, as if you'd started your work
now. The result is a straight history without merge commits, and conflicts are met one commit at a time. Rebasing
**creates new commits** (new hashes), so the rule is: **rebase only commits that nobody else has**. If you've pushed
the branch, update it with `git push --force-with-lease`, which refuses if someone else pushed to it meanwhile;
never rebase or force-push `main`. `git config pull.rebase true` makes `git pull` rebase your unpushed commits onto
what you fetched instead of adding a merge commit for every pull. `git rebase -i` lets you reword, squash or drop
commits on your own branch before a pull request.

### Undoing

| Situation | Command | Rewrites history? |
|---|---|---|
| Throw away an edit | `git restore <file>` | No (the edit is gone) |
| Unstage | `git restore --staged <file>` | No |
| Fix the last commit (message, forgotten file) | `git commit --amend` | Yes: only before pushing |
| Stop tracking a file, keep it on disk | `git rm --cached <file>` + `.gitignore` | No |
| Undo a pushed commit | `git revert <commit>`: a new commit that reverses it | No: safe on shared branches |
| Drop local commits | `git reset --hard <commit>` (`--soft` keeps the changes staged) | Yes: only before pushing |
| Find something you "lost" | `git reflog`: every position HEAD had for 90 days | No |

A secret that was **pushed** is leaked, even if a later commit deletes it: anyone who fetched has it. Revoke or
rotate it first, then remove it from history (`git filter-repo`) if it matters. GitHub's push protection blocks many
known secret formats before they're pushed. Kata 04 practises the safe version: the secret wasn't pushed yet.

### Stash and tags

`git stash` puts uncommitted changes aside (to switch branches for an urgent fix); `git stash pop` brings them back.
**Tags** name commits permanently: use **annotated** tags for releases (`git tag -a v1.1.0 -m "…"`: who, when, why)
and push them explicitly (`git push origin v1.1.0`). Versions follow **semantic versioning**: MAJOR.MINOR.PATCH, where
a patch fixes, a minor adds without breaking, and a major breaks compatibility.

::: deprecated `git checkout` for everything → `git switch` and `git restore`
#### What it is
`git checkout` switched branches (`git checkout main`), created them (`-b`), detached HEAD, and also threw away file
changes (`git checkout -- file`).

#### Why it's deprecated
One command doing unrelated things: a typo could turn "switch branch" into "discard my changes". Git 2.23 (2019)
split it, and Git's list of breaking changes records `checkout` as replaced by the pair.

#### What replaced it
`git switch` for branches (`git switch -c new`, `git switch --detach v1.0.0`) and `git restore` for files
(`git restore file`, `git restore --staged file`, `git restore --source=HEAD~2 file`).

#### When you'll still see it
Almost every tutorial before 2020 and many scripts. `git checkout` still works and isn't scheduled for removal; prefer
the new commands in your own work and teaching.
:::

::: task Kata 01: your first repository
`node scripts/kata.mjs start 01-first-repo` creates a project that isn't under version control yet, with a
`node_modules/` folder and a `.env` holding a secret. Configure your name and email, make it a repository on `main`,
write `.gitignore` before the first commit, commit the project, then add and commit a README. `check` verifies the
branch, at least two commits with your name, `.gitignore`, that neither `node_modules` nor `.env` is tracked, the
messages (10–72 characters, not "update"), and a clean `git status`.
:::

::: solution
```bash
git init -b main
printf "node_modules/\n.env\n" > .gitignore
git status                       # node_modules and .env no longer appear
git add .
git commit -m "Add the ShopLite starter: page, package and delivery rules"
echo "# ShopLite mini" > README.md
git add README.md
git commit -m "Add a README"
```

The order matters: `.gitignore` must exist before the first `git add .`, or the secret is in the first commit and
`git rm --cached` only removes it from later ones.
:::

::: task Katas 02–04: history, a conflict, and undoing
**02** answers four questions about a teammate's repository with `log`, `blame` and `bisect`. **03** merges two
feature branches into a `main` that has moved on, resolving a conflict so both features survive (`node
expected-test.mjs` must pass), and deletes the branches. **04** starts with three pushed and two unpushed commits:
revert the pushed "US dollars" commit without rewriting history, remove the `.env` from the unpushed "wip" commit and
give it a real message, then push.
:::

::: solution
`solutions/README.md` has the commands. The ideas to discuss: kata 02's bug hides in a commit called "refactoring",
which is why reviews look at every changed line; kata 03's conflict has no "right side", only a right *result*,
proven by the test; in kata 04, pushed commits are reverted and unpushed ones may be amended, and the checker fails
anyone who resets and force-pushes `main` ("the pushed history wasn't rewritten").
:::

::: ar
الدورة اليومية: git status لمعرفة ما تغيّر، ثم git diff، ثم git add لتجهيز التغييرات، ثم git commit برسالة تقول ماذا يفعل التغيير بصيغة الأمر في أقل من 72 حرفاً، ثم git push. ونضع في ‎.gitignore‎ ما لا يُحفظ مثل node_modules والأسرار في ‎.env‎. نقرأ التاريخ بالأوامر log و show و blame و log -S، ونجد الـ commit الذي أدخل الخطأ بالأمر git bisect. ننشئ فرعاً بالأمر git switch -c ثم ندمجه بالأمر git merge، وإذا عدّل الطرفان الأسطر نفسها يحدث تعارض (conflict) نحله يدوياً ثم نشغّل الاختبارات. الأمر rebase يعيد تشغيل الـ commits فوق آخر main فيصبح التاريخ خطاً مستقيماً، لكنه ينشئ commits جديدة، فلا نستخدمه إلا على ما لم يشاركه غيرنا. وللتراجع: restore و commit --amend قبل الدفع، و revert لما تم دفعه، و reflog لاستعادة ما ظننا أنه فُقد. والسر الذي تم دفعه يُعتبر مسرّباً ويجب تغييره فوراً.
:::

```slide
type: section
title: Useful Git Commands and Basic Concepts
subtitle: The daily loop, reading history, branches and conflicts, rebasing, undoing, stash and tags
```

```slide
type: code
title: "The daily loop"
lang: bash
file: examples/cheatsheet.md
steps:
  - caption: "**Look before you commit**: what changed, and exactly what the commit will contain."
    code: |
      git status
      git diff
      git add src/cart.ts            # or git add -p: choose pieces
      git diff --staged
  - caption: "**Commit one thing, with a message that says what it does**; then share."
    code: |
      git commit -m "Add the wishlist count to the header"
      git log --oneline --graph
      git push
notes: |
  Conventional Commits: feat(cart): …, fix(checkout): …, docs: …. ShopLite's CI checks them on every pull request (scripts/check-commits.mjs).
```

```slide
type: cards
title: "Reading history"
cards:
  - title: "log --graph"
    text: "What happened, branch by branch."
    icon: "≡"
  - title: "show"
    text: "One commit's message and changes."
    icon: "◉"
  - title: "blame"
    text: "Who last changed each line, and in which commit."
    icon: "?"
  - title: "log -S"
    text: "When a piece of text was added or removed."
    icon: "⌕"
  - title: "bisect"
    text: "Binary search for the commit that broke a test."
    icon: "½"
    color: teal
notes: |
  Kata 02: git bisect run node test.mjs finds the culprit in 3 steps among 9 commits. It's a "refactoring" that changed >= to >.
```

```slide
type: diagram
title: "Fast-forward or merge commit"
steps:
  - caption: "**main didn't move**: merging just moves main forward."
    nodes:
      - { id: a, label: "A", x: 0.6, y: 1.2, w: 1.3, h: 0.8, style: mist }
      - { id: b, label: "B", x: 2.6, y: 1.2, w: 1.3, h: 0.8, style: mist }
      - { id: c, label: "C", x: 4.6, y: 1.2, w: 1.3, h: 0.8, style: teal }
      - { id: d, label: "D", x: 6.6, y: 1.2, w: 1.3, h: 0.8, style: teal }
      - { id: main, label: "main (after)", x: 6.2, y: 0.1, w: 2.2, h: 0.7, style: accent }
    edges:
      - [b, a]
      - [c, b]
      - [d, c]
      - [main, d]
  - caption: "**Both moved**: a merge commit with two parents."
    nodes:
      - { id: a, label: "A", x: 0.6, y: 1.2, w: 1.3, h: 0.8, style: mist }
      - { id: b, label: "B", x: 2.6, y: 0.3, w: 1.3, h: 0.8, style: mist }
      - { id: c, label: "C", x: 2.6, y: 2.1, w: 1.3, h: 0.8, style: teal }
      - { id: m, label: "M (merge)", x: 5.0, y: 1.2, w: 2.0, h: 0.8, style: accent }
    edges:
      - [b, a]
      - [c, a]
      - [m, b]
      - [m, c]
notes: |
  git merge --ff-only refuses to create a merge commit: useful when a team wants main to stay linear.
```

```slide
type: code
title: "A conflict"
lang: text
file: katas/03-merge-conflict/README.md
steps:
  - caption: "**Git marks the overlap**: your side (HEAD) and theirs."
    code: |
      <<<<<<< HEAD
        if (code === "FREESHIP") return 0;
      =======
      export const couponDiscount = …
      >>>>>>> feature/welcome10
  - caption: "**You write the right result**, test it, then conclude the merge."
    code: |
      # edit: keep both features, remove the markers
      node expected-test.mjs          # ok
      git add delivery.js test.mjs
      git commit                      # or git merge --abort to back out
notes: |
  There's no "right side" in a conflict, only a right result. The test proves it.
```

```slide
type: compare
title: "Rebase: a straight line, new commits"
left:
  label: "Safe"
  color: teal
  title: "Your own, unpushed or your branch"
  items:
    - "git rebase origin/main before a pull request"
    - "git rebase -i: reword, squash, drop"
    - "git push --force-with-lease to update your branch"
right:
  label: "Never"
  color: accent
  title: "Shared history"
  items:
    - "Rebasing or resetting main"
    - "git push --force on a shared branch"
    - "Teammates' clones would disagree with GitHub"
notes: |
  pull.rebase=true: git pull replays your unpushed commits on top of what you fetched, no merge commit per pull.
```

```slide
type: cards
title: "Undo, safely"
cards:
  - title: "restore"
    text: "Throw away an edit, or unstage."
    icon: "↺"
  - title: "commit --amend"
    text: "Fix the last commit, before pushing."
    icon: "✎"
  - title: "revert"
    text: "Undo a pushed commit with a new one."
    icon: "⟲"
    color: teal
  - title: "reset"
    text: "Drop local commits. Never on shared history."
    icon: "⚠"
  - title: "reflog"
    text: "Every place HEAD has been: nothing committed is lost."
    icon: "⌕"
notes: |
  A pushed secret is leaked: rotate it first. Kata 04 is the case where it wasn't pushed yet, so the commit can be amended.
```

```slide
type: lab
label: Katas
title: "Katas 01–04"
goal: Real situations in small repositories, each with a checker.
tasks:
  - "01: init, .gitignore before the first commit, two commits"
  - "02: log, blame, bisect on a teammate's history"
  - "03: merge two features through a conflict"
  - "04: amend, untrack a secret, revert what's pushed"
starter: code/katas/
done:
  - "node scripts/kata.mjs check <kata> passes"
notes: |
  node scripts/kata.mjs reset <kata> starts over. Solutions in solutions/README.md; node scripts/selftest.mjs proves they work.
```

## Introduction to GitHub

### Git and GitHub

Git is the tool; GitHub is a service built around it (owned by Microsoft since 2018). GitHub stores repositories and
adds what Git doesn't have: a web interface for code and history, **pull requests** for reviewing changes before
they're merged, **issues** for bugs and ideas, **Actions** for CI/CD (Course 12), **Packages** and the container
registry (Course 11), **Pages** for static sites, **releases**, permissions for teams, and security scanning.
GitLab and Bitbucket offer the same core (session 2).

The Free plan gives unlimited public and private repositories with unlimited collaborators; Actions are free on
public repositories, and private ones get a monthly allowance (about 2,000 minutes on standard Linux runners).

### Repositories and access

Create a repository on github.com (**+** → New repository) or from the terminal (`gh repo create`). **Public**
repositories are visible to everyone; **private** ones only to people you invite. A good repository has a README
(what it is, how to run it), a licence for open source, `.gitignore`, and a `CONTRIBUTING.md` for teams.

Git talks to GitHub over **HTTPS** or **SSH**:

- **HTTPS** with Git Credential Manager (installed with Git for Windows) or `gh auth login`: you sign in through the
  browser once, and the tool stores a token. URLs look like `https://github.com/you/shoplite.git`.
- **SSH**: you create a key pair (`ssh-keygen -t ed25519`), give GitHub the public key (Settings → SSH and GPG keys),
  and push with no prompts. URLs look like `git@github.com:you/shoplite.git`. Session 2 sets one up step by step.

Turn on **two-factor authentication**: GitHub requires it for anyone who contributes code. Use **personal access
tokens** (fine-grained, with an expiry) for scripts, never your password.

**Forks.** To contribute to a repository you can't push to (an open-source project), **fork** it (your own copy on
GitHub), push a branch to your fork, and open a pull request to the original. Keep your fork current by adding the
original as a second remote, `upstream`, and pulling from it.

### Pull requests and code review

A **pull request** (PR) proposes merging a branch into another, usually `main`. It shows the commits and the diff,
runs the CI checks on every push, and collects the review:

1. Push a branch and open the PR (title, description, `Closes #42` to close an issue on merge). Open it early as a
   **draft** to get feedback before it's finished.
2. Reviewers read **Files changed**, comment on lines, suggest edits, and finish with *Comment*, *Approve* or
   *Request changes* (Course 10's labelled comments: blocking, suggestion, nit, question).
3. The author answers each comment, pushes fixes (the PR updates itself), and re-requests review.
4. When CI is green and reviewers approve, merge with one of three buttons: **Create a merge commit** (keeps the
   branch's commits and adds a merge commit), **Squash and merge** (one commit for the whole PR), **Rebase and merge**
   (the branch's commits replayed onto `main`, no merge commit). Then delete the branch.

### Protecting main, issues, Actions and releases

**Branch protection** (Settings → Rules → Rulesets) makes the workflow mandatory: changes to `main` only through pull
requests, a required number of approvals, required status checks (ShopLite's CI), no force pushes, no deletion.
**CODEOWNERS** requests reviews automatically from the people responsible for each folder.

**Issues** track bugs and features; **issue forms** (`.github/ISSUE_TEMPLATE/*.yml`) ask for exactly the information
the team needs, such as Course 12's user story and acceptance criteria. Labels, milestones, assignees and
**Projects** (boards and tables) organize them.

**Actions** run workflows on events (push, pull request, a schedule, a release); ShopLite's CI from Course 12 is one.
**Releases** attach notes and files to a tag; `--generate-notes` builds the notes from merged pull requests.

### GitHub flow

The workflow most web teams use, and ShopLite's (`CONTRIBUTING.md`): `main` is always deployable and protected;
every change is a short-lived branch, a pull request with green CI and a review, merged and deleted; releases are tags
on `main`. **Trunk-based development** goes further (tiny branches merged daily, unfinished work behind feature
flags); **Git flow** (long-lived `develop`, `release/*`, `hotfix/*` branches) suits products shipped in versions to
customers, and is heavy for a website deployed several times a day.

::: deprecated Passwords for Git over HTTPS → tokens, the credential manager, or SSH
#### What it is
Typing your GitHub account password when `git push` asked for one.

#### Why it's deprecated
GitHub stopped accepting account passwords for Git operations in August 2021: a password gives full access to the
account, can't be limited to one repository, and is often reused elsewhere.

#### What replaced it
Git Credential Manager or `gh auth login` (sign in through the browser; a token is stored for you), fine-grained
personal access tokens with an expiry for scripts, or SSH keys. Two-factor authentication on the account.

#### When you'll still see it
Old tutorials ("enter your username and password"), and the prompt itself, which now expects a token in the password
field.
:::

::: ar
Git هو الأداة، و GitHub خدمة مبنية حولها تضيف واجهة ويب وطلبات الدمج (pull requests) لمراجعة التغييرات قبل دمجها، والمهام (issues)، و Actions للتكامل المستمر، والإصدارات والصلاحيات. نتصل بـ GitHub عبر HTTPS مع مدير بيانات الاعتماد أو عبر مفاتيح SSH، ونفعّل التحقق الثنائي، ونستخدم الرموز (tokens) بدلاً من كلمة المرور. طلب الدمج يعرض الـ commits والاختلافات ويشغّل فحوص CI، ويعلّق المراجعون على الأسطر ثم يوافقون أو يطلبون تغييرات، ثم ندمج بإحدى ثلاث طرق: merge commit أو squash أو rebase، ونحذف الفرع. وتجعل قواعد حماية الفرع (branch protection) العمل عبر طلبات الدمج ونجاح الفحوص إلزامياً. ونتبع GitHub flow: فرع main قابل للنشر دائماً، وكل تغيير فرع قصير وطلب دمج ومراجعة، والإصدارات وسوم (tags) على main.
:::

```slide
type: section
title: Introduction to GitHub
subtitle: Hosting, access, pull requests and reviews, protection, issues, Actions and releases, GitHub flow
```

```slide
type: cards
title: "What GitHub adds to Git"
cards:
  - title: "Pull requests"
    text: "Review a branch before it's merged."
    icon: "⇄"
    color: teal
  - title: "Issues"
    text: "Bugs and features, with forms and boards."
    icon: "◎"
  - title: "Actions"
    text: "CI/CD on every push (Course 12)."
    icon: "▶"
  - title: "Protection"
    text: "main changes only through green, approved PRs."
    icon: "🛡"
  - title: "Releases"
    text: "Notes and files on a tag."
    icon: "⇪"
notes: |
  GitLab and Bitbucket have the same core under other names (session 2).
```

```slide
type: compare
title: "HTTPS or SSH"
left:
  label: "HTTPS"
  color: mist
  title: "https://github.com/you/shoplite.git"
  items:
    - "Sign in once: Git Credential Manager or gh auth login"
    - "A token is stored, never your password"
    - "Works through most firewalls"
right:
  label: "SSH"
  color: teal
  title: "git@github.com:you/shoplite.git"
  items:
    - "ssh-keygen -t ed25519, public key to GitHub"
    - "No prompts; a passphrase protects the key"
    - "Session 2 sets one up on Windows"
notes: |
  Two-factor authentication is required for contributors. Fine-grained tokens with an expiry for scripts.
```

```slide
type: diagram
title: "A pull request's life"
steps:
  - caption: "Branch, push, open; CI runs on every push; review; merge; delete the branch."
    nodes:
      - { id: br, label: "Branch + commits", x: 0.2, y: 1.2, w: 2.4, h: 0.9, style: mist }
      - { id: pr, label: "Open PR (Closes #42)", x: 2.9, y: 1.2, w: 2.6, h: 0.9, style: accent }
      - { id: ci, label: "CI checks", x: 5.8, y: 0.3, w: 2.2, h: 0.8, style: teal }
      - { id: rv, label: "Review", x: 5.8, y: 2.1, w: 2.2, h: 0.8, style: teal }
      - { id: mg, label: "Merge, delete branch", x: 8.4, y: 1.2, w: 3.2, h: 0.9, style: accent }
    edges:
      - [br, pr]
      - [pr, ci]
      - [pr, rv]
      - [ci, mg]
      - [rv, mg]
notes: |
  Show ShopLite's pull request template: what, why, Closes #, acceptance criteria (CHK-…), how it was tested, checklist.
```

```slide
type: compare
title: "Three merge buttons"
left:
  label: "Merge commit"
  color: mist
  title: "Keeps everything"
  items:
    - "The branch's commits plus a merge commit"
    - "History shows where branches joined"
    - "A busier graph"
right:
  label: "Squash / Rebase"
  color: teal
  title: "A straight main"
  items:
    - "Squash: one commit per PR"
    - "Rebase: the branch's commits, replayed"
    - "ShopLite uses rebase and merge"
notes: |
  The choice is a team rule, recorded in CONTRIBUTING.md and enforced in the repository settings.
```

```slide
type: diagram
title: "GitHub flow"
steps:
  - caption: "main is always deployable; every change is a short branch and a reviewed, green pull request."
    nodes:
      - { id: m1, label: "main", x: 0.3, y: 1.3, w: 1.6, h: 0.8, style: accent }
      - { id: f, label: "feature/42-wishlist-count", x: 2.4, y: 0.2, w: 4.0, h: 0.8, style: teal }
      - { id: p, label: "PR: CI + review", x: 6.8, y: 0.2, w: 2.6, h: 0.8, style: mist }
      - { id: m2, label: "main + v1.1.0", x: 9.0, y: 1.3, w: 2.6, h: 0.8, style: accent }
    edges:
      - [m1, f]
      - [f, p]
      - [p, m2]
notes: |
  Trunk-based is GitHub flow with even shorter branches and feature flags; Git flow's develop/release/hotfix branches suit versioned products.
```

## List of useful GitHub Commands

GitHub's command-line tool, **`gh`**, does from the terminal what the website does: create repositories, open and
review pull requests, follow CI, publish releases, and call any GitHub API. Install it with `winget install
GitHub.cli` (or `brew install gh`), then `gh auth login` once; it also configures Git to push over HTTPS with your
account.

| Task | Command |
|---|---|
| Sign in / check | `gh auth login` / `gh auth status` |
| Create a repository from this folder and push it | `gh repo create shoplite --private --source=. --push` |
| Clone by name / open in the browser | `gh repo clone owner/repo` / `gh repo view --web` |
| Report or list issues | `gh issue create --title "…"` / `gh issue list --label bug` |
| Open a pull request from this branch | `gh pr create --fill` (`--draft` for an early one) |
| See pull requests waiting for you | `gh pr status` / `gh pr list` |
| Review someone's pull request locally | `gh pr checkout 42`, run it, then `gh pr review 42 --approve` or `--request-changes -b "…"` |
| Follow CI | `gh pr checks` / `gh run watch` / `gh run view --log-failed` |
| Merge | `gh pr merge --rebase --delete-branch` |
| Release | `gh release create v1.1.0 --generate-notes` |
| Anything else | `gh api repos/{owner}/{repo}/...` |

And the Git commands that talk to GitHub, whatever the host:

| Task | Command |
|---|---|
| Copy a repository | `git clone git@github.com:you/shoplite.git` |
| See and add remotes | `git remote -v`, `git remote add upstream <url>` |
| Get new commits / integrate them | `git fetch` / `git pull` |
| Publish a branch, and follow it | `git push -u origin feature/42-wishlist-count` |
| Update a rebased branch safely | `git push --force-with-lease` |
| Delete a remote branch | `git push origin --delete feature/42-wishlist-count` |
| Publish tags | `git push origin v1.1.0` (or `--tags`) |
| Clean up branches deleted on GitHub | `git fetch --prune` |

::: deprecated `hub` → `gh`
#### What it is
`hub`, an unofficial wrapper that added GitHub commands to `git` (`hub pull-request`, `hub fork`).

#### Why it's deprecated
GitHub built an official tool with a broader design (issues, Actions runs, releases, Codespaces, the API,
extensions); `hub` is no longer developed.

#### What replaced it
`gh`, the official GitHub CLI, released as 1.0 in 2020 and updated every few weeks.

#### When you'll still see it
Old scripts and dotfiles with `alias git=hub`. Replace the calls with their `gh` equivalents.
:::

::: task Kata 05: catch up with the team, then release
`node scripts/kata.mjs start 05-rebase-release` gives you a feature branch, already pushed, while a teammate pushed
two commits to `main` on the pretend GitHub. Fetch, rebase onto `origin/main`, update your branch with
`--force-with-lease`, fast-forward `main`, change `VERSION` to 1.1.0, commit, tag `v1.1.0` (annotated), push `main` and
the tag, and delete the branch on GitHub and locally. The check wants a linear `main` with your commits after the
teammate's, the annotated tag on the tip, and no feature branch left.
:::

::: solution
```bash
git fetch
git rebase origin/main
git push --force-with-lease
git switch main
git merge --ff-only origin/main
git merge --ff-only feature/wishlist-count
echo 1.1.0 > VERSION
git commit -am "Release 1.1.0"
git tag -a v1.1.0 -m "ShopLite 1.1.0: the wishlist count"
git push origin main v1.1.0
git push origin --delete feature/wishlist-count
git branch -d feature/wishlist-count
```

Students who `git pull` without rebasing get a merge commit and fail "main's history is a straight line": the same
rule ShopLite's repository enforces with "rebase and merge".
:::

::: ar
أداة GitHub الرسمية للطرفية هي gh، وتنفذ ما ينفذه الموقع: إنشاء المستودعات، وفتح طلبات الدمج ومراجعتها، ومتابعة CI، ونشر الإصدارات، واستدعاء أي واجهة برمجية لـ GitHub. نثبتها بالأمر winget install GitHub.cli ونسجل الدخول مرة واحدة بالأمر gh auth login. ومن أهم أوامرها: gh repo create و gh pr create و gh pr checkout لمراجعة طلب دمج محلياً و gh pr checks و gh run watch لمتابعة الفحوص و gh pr merge و gh release create. أما أوامر Git التي تتعامل مع أي خادم فهي clone و remote و fetch و pull و push، مع push --force-with-lease لتحديث فرع أعيد ترتيبه بأمان، و push origin --delete لحذف فرع بعيد، ودفع الوسوم صراحة.
:::

```slide
type: section
title: List of useful GitHub Commands
subtitle: gh for repositories, issues, pull requests, CI and releases, and the Git commands that talk to GitHub
```

```slide
type: code
title: "A feature with gh, start to finish"
lang: bash
file: examples/github-cli.md
steps:
  - caption: "**An issue and a branch**."
    code: |
      gh issue create --title "Show the wishlist count in the header"
      git switch -c feature/42-wishlist-count
      git commit -am "feat(header): show the wishlist count"
      git push -u origin feature/42-wishlist-count
  - caption: "**The pull request**: open, follow CI, merge."
    code: |
      gh pr create --fill              # body: Closes #42
      gh pr checks --watch
      gh pr merge --rebase --delete-branch
  - caption: "**Review a teammate's**, and **release**."
    code: |
      gh pr checkout 43 && npm run ci
      gh pr review 43 --approve
      git tag -a v1.1.0 -m "ShopLite 1.1.0" && git push origin v1.1.0
      gh release create v1.1.0 --generate-notes
notes: |
  Everything here can also be done on github.com. The terminal is faster once the steps are familiar, and scriptable.
```

```slide
type: cards
title: "Git and remotes"
cards:
  - title: "fetch / pull"
    text: "Get new commits; pull also integrates them."
    icon: "⤓"
  - title: "push -u"
    text: "Publish a branch and remember where it goes."
    icon: "⤒"
    color: teal
  - title: "--force-with-lease"
    text: "Update a rebased branch only if nobody pushed."
    icon: "⚠"
  - title: "push --delete"
    text: "Remove a merged branch on GitHub."
    icon: "✕"
  - title: "push tags"
    text: "Tags travel only when pushed: git push origin v1.1.0."
    icon: "⌂"
notes: |
  git fetch --prune removes origin/* bookmarks for branches deleted on GitHub.
```

```slide
type: lab
label: Kata
title: "Kata 05: catch up, then release"
goal: Rebase onto the team's work, keep main linear, release with an annotated tag.
tasks:
  - "fetch; rebase onto origin/main"
  - "push --force-with-lease your branch"
  - "fast-forward main; VERSION 1.1.0; commit"
  - "tag -a v1.1.0; push main and the tag"
  - "delete the branch on GitHub and locally"
starter: code/katas/05-rebase-release/
done:
  - "A straight main, v1.1.0 on its tip, no feature branch"
notes: |
  On GitHub these are the "Rebase and merge" and "Delete branch" buttons and gh release create.
```

```slide
type: lab
label: Homework
title: "Homework: ShopLite's team workflow"
goal: Milestone 9, part 2 on your own ShopLite, done the way a team would.
tasks:
  - ".gitattributes; protect main with a ruleset"
  - "CONTRIBUTING, PR template, issue forms, via a PR"
  - "One feature: issue → branch → Conventional Commits → PR → rebase and merge"
  - "CHANGELOG, tag v1.0.0, gh release create"
starter: code/homework/
done:
  - "Links: repository, merged PR, release"
notes: |
  The reference is shoplite/ milestone 9: CONTRIBUTING.md, .github/, scripts/check-commits.mjs, CHANGELOG.md.
```

## Homework and Self-Study

**Homework: ShopLite's team workflow on GitHub** (`code/homework/`). Add `.gitattributes` and renormalize line
endings in one commit; protect `main` with a ruleset (pull requests, the CI check, no force pushes); add
`CONTRIBUTING.md`, a pull request template and issue forms through a pull request; deliver one feature the whole way
(issue → `feature/<issue>-…` branch → Conventional Commits → pull request with `Closes #…` → green CI → review →
rebase and merge); then write `CHANGELOG.md`, tag `v1.0.0` and publish a GitHub release. Hand in the repository, the
merged pull request and the release. The reference is ShopLite milestone 9: `CONTRIBUTING.md`, `.github/`,
`scripts/check-commits.mjs` (a `commits` job checks every pull request's messages) and `CHANGELOG.md`.

**Self-study** (`13-git/self-study/`): the activity sheet takes a student from installing Git to a GitHub repository
with branches, a merged pull request and a release, and `node self-check.mjs <repository>` checks the result.

::: mistakes
- Committing before writing `.gitignore`: `node_modules` or `.env` in the first commit.
- `git add .` without reading `git status` first; commits that mix unrelated changes.
- Messages like "update", "fix", "wip"; no reason given for surprising changes.
- Working directly on `main`; long-lived branches that drift for weeks.
- Rebasing, resetting or force-pushing commits others have (`main`, a shared branch); `--force` instead of `--force-with-lease`.
- Resolving a conflict by picking one side without running the tests; leaving conflict markers.
- Deleting a pushed secret in a new commit and thinking it's gone.
- Panicking after a bad reset: `git reflog` shows where everything was.
- Forgetting to push tags; lightweight tags for releases.
- Typing an account password for Git; no two-factor authentication.
- Pull requests with no description, no linked issue, or thousands of lines.
:::

::: discussion
1. Why is a branch in Git so cheap compared with a branch in Subversion?
2. Your teammate rebased `main` and force-pushed. What happens to everyone else's clones, and how do you recover?
3. Merge commits, squash or rebase: which would you choose for ShopLite, and what does each make easier later?
4. When is it right to commit directly to `main`?
5. A `.env` with a real payment key was pushed an hour ago to a private repository. What do you do, in order?
6. What should a pull request description contain so a reviewer can review it in ten minutes?
7. Git flow, GitHub flow or trunk-based: which fits a mobile app released monthly? A website deployed daily?
:::

::: quiz
1. What does a distributed version control system give every clone?
2. Name the three settings to configure right after installing Git.
3. What do a blob, a tree and a commit contain?
4. Why can't Git's history be changed silently?
5. What is a branch, technically? What is HEAD?
6. Name Git's three areas and the commands that move changes between them.
7. What is `origin/main`, and when does it change?
8. What makes a good commit message?
9. What belongs in `.gitignore`? What does `.gitattributes` solve?
10. Which command finds the commit that introduced a bug, and how does it work?
11. When is a merge a fast-forward?
12. How do you resolve a merge conflict?
13. What does `git rebase main` do, and when must you not use it?
14. What's the difference between `--force` and `--force-with-lease`?
15. How do you undo a commit that's already pushed?
16. What can `git reflog` recover?
17. Why should release tags be annotated, and how are they shared?
18. How does Git authenticate to GitHub without your password?
19. Describe a pull request from opening to merging.
20. What can branch protection enforce?
21. Which `gh` commands open a pull request, follow its checks, and merge it with rebase?
22. What is GitHub flow?
:::

::: answers
1. The whole history: commit, log, branch and diff work locally and offline, and every clone is a backup.
2. `user.name`, `user.email` and `init.defaultBranch main` (and on Windows, line-ending handling).
3. A blob holds a file's contents; a tree maps names to blobs and subtrees (a folder); a commit points at one tree and its parent commit(s), with author, committer, date and message.
4. Every object is named by a hash of its content, and each commit includes its parent's hash, so changing anything in the past changes every later hash.
5. A branch is a name that points at one commit and moves forward when you commit on it; HEAD says where you are, usually by pointing at the current branch.
6. Working tree, index (staging area), repository; `git add` and `git commit` move forward, `git restore --staged` and `git restore` move back.
7. A read-only bookmark of where the remote's `main` was at your last `fetch` or `pull`; it changes only when you talk to the remote.
8. It describes one change, in the imperative, in 72 characters or fewer, with a body explaining why when it isn't obvious (and a type such as `feat:` in Conventional Commits).
9. Files that shouldn't be versioned: dependencies (`node_modules/`), build output, logs, secrets (`.env`). `.gitattributes` keeps line endings consistent across Windows, macOS and Linux and marks binary files.
10. `git bisect`: you mark a good and a bad commit, Git checks out the middle, you (or `git bisect run <test>`) say good or bad, and it halves the range until it names the first bad commit.
11. When the current branch hasn't moved since the other branch started: the branch pointer just moves forward, with no merge commit.
12. Edit each conflicted file to the correct result, remove the markers, run the tests, `git add` the files and `git commit` (or `git merge --abort` to back out).
13. It replays your branch's commits on top of `main`, creating new commits with a straight history; never on commits others already have, such as `main` or a shared branch.
14. `--force` overwrites the remote branch whatever it contains; `--force-with-lease` refuses if the remote moved since your last fetch, so you can't erase a teammate's push.
15. `git revert <commit>`: a new commit that reverses it, leaving the shared history intact.
16. Any commit HEAD pointed at in the last 90 days, including commits "lost" by a reset, a rebase or a deleted branch.
17. Annotated tags record who, when and why, and are what release tools expect; tags aren't pushed with branches, so push them explicitly (`git push origin v1.1.0`).
18. With a stored token (Git Credential Manager or `gh auth login`), a personal access token, or an SSH key pair whose public key is on GitHub.
19. Push a branch, open the PR with a description and linked issue, CI runs on every push, reviewers comment and approve or request changes, the author updates it, and when it's green and approved it's merged (merge commit, squash or rebase) and the branch deleted.
20. Changes only through pull requests, a number of approvals, required status checks, up-to-date branches, no force pushes, no deletion, code owners' review.
21. `gh pr create --fill`, `gh pr checks --watch`, `gh pr merge --rebase --delete-branch`.
22. `main` always deployable and protected; every change on a short-lived branch merged through a reviewed pull request with green CI; releases are tags on `main`.
:::

```slide
type: quiz
question: "You pushed a commit that breaks the prices. Teammates have pulled it. What do you do?"
options:
  - "git reset --hard HEAD~1, then git push --force"
  - "git revert <commit>, then git push"
  - "git commit --amend"
  - "Delete the repository and push again"
answer: 1
explain: "Revert adds a commit that undoes it; nobody's history is rewritten."
```

```slide
type: quiz
question: "What is a branch in Git?"
options:
  - "A copy of all the files"
  - "A folder on the server"
  - "A name pointing at one commit"
  - "A list of changes"
answer: 2
explain: "Creating a branch writes a few bytes; committing moves the branch to the new commit."
```

```slide
type: quiz
question: "Your branch was pushed, then you rebased it. How do you update it on GitHub?"
options:
  - "git push --force-with-lease"
  - "git push --force"
  - "git pull, then git push"
  - "Delete it and open a new pull request"
answer: 0
explain: "It replaces the branch only if nobody else pushed to it since you fetched."
```

```slide
type: quiz
question: "Which merge keeps main a straight line of the branch's own commits?"
options:
  - "Create a merge commit"
  - "Rebase and merge"
  - "Squash and merge"
  - "Fast-forward is impossible on GitHub"
answer: 1
explain: "Squash also keeps it straight, but turns the branch into a single commit."
```

```slide
type: recap
items:
  - "Git is distributed: every clone has the whole history; configure name, email, main"
  - "Commits are snapshots of content-named objects; branches and HEAD are pointers"
  - "status, diff, add, commit, log; blame and bisect to investigate"
  - "Branch, merge, resolve conflicts with tests; rebase only what's yours"
  - "Undo: restore, amend before pushing, revert after; reflog finds the rest"
  - "GitHub: pull requests, reviews, protection, issues, Actions, releases; gh in the terminal"
notes: |
  Next session: GitLab, self-managed in Docker, and Bitbucket. ShopLite's .gitlab-ci.yml is already in place.
```
