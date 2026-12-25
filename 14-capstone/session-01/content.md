---
track: React Track
course: "Capstone"
courseShort: Capstone
courseNo: "14"
session: 1
title: "Capstone: ShopLite, your release"
subtitle: One feature from idea to release, on your own - the brief, the checklist, the milestones, the rubric, the presentation and a worked example
glyph: "★"
version: "1.0"
objectives:
  - Explain what the capstone asks for - one feature through the whole stack, released and presented - and what is handed in
  - Choose a feature from the menu that fits the time and your strengths, and scope it with a proposal
  - Use the requirements checklist and capstone-check.mjs to know when the work meets the bar
  - Plan the work in four milestones - spec, API, shop, release - and know what each checkpoint reviews
  - Read the rubric and its gates, and predict how a piece of work will be marked
  - Prepare a presentation and a live demo that follow the spec's use case
  - Follow the reference build (coupons the admin manages) from spec to release as a model for your own feature
prerequisites:
  - "Your ShopLite at milestone 9 with its v1.0.0 tag (Courses 08 to 13)"
  - "Course 12: specs with check-docs, acceptance criteria traced with npm run trace"
  - "Course 13: GitHub flow, Conventional Commits, releases"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/brief/`: the brief, the feature menu, the requirements checklist, the milestones, the rubric, the presentation guide"
  - "`code/templates/`: the spec, proposal, demo script and reflection templates"
  - "`code/reference/WORKED-EXAMPLE.md` and `shoplite/` (v1.0.0): the reference build"
  - "`code/scripts/capstone-check.mjs`: the automatic checks; `selftest.mjs` checks the checker"
  - "`code/scoring-sheet.csv`: one row per student"
outline:
  - Project Brief
  - Requirements Checklist
  - Milestones
  - Grading Rubric
  - Presentation Guide
  - Final ShopLite Reference Build
flow:
  - "Where ShopLite is; what the capstone asks; the rules; what is handed in; the feature menu and how to choose; task 01 (proposal)"
  - "The checklist by area; what capstone-check.mjs checks; running it on your repository; task 02 (baseline check)"
  - "C1 to C4; what each checkpoint reviews; working in small pull requests"
  - "Seven criteria and their levels; gates; ambition; how marking works; a worked marking example"
  - "Six parts; the demo script; preparing the stack; questions to expect"
  - "Coupons the admin manages: the spec, the API, the shop, the bugs, the release; task 03 (first rules and criteria)"
titleNotes: |
  This is the last course. Students have built ShopLite piece by piece; now they do what a developer on a product
  team does every few weeks: take one feature from an idea to a release, alone, and show it working. The session
  explains the brief and the bar, then walks through the course's own reference build as the model.
agendaNotes: |
  Six parts, from the brief to the worked example. Students leave with a chosen feature, a draft proposal, the
  first rules and criteria of their spec, and capstone-check.mjs run once on their own repository.
---

# Capstone: ShopLite, your release

ShopLite has grown course by course: static pages, a design system, a cart, TypeScript, Bootstrap, a React SPA, a
REST API with MongoDB, Docker, a spec traced to tests, CI and a team workflow. Every feature so far came with
instructions. The capstone removes them: each student chooses **one feature**, specifies it, builds it through the
whole stack, proves it with tests, releases it, and presents it.

This session hands out the capstone and sets the bar. It follows the course outline: the **project brief** (with the
feature menu), the **requirements checklist** (what must be true to pass, and the script that checks much of it),
the **milestones**, the **grading rubric**, the **presentation guide**, and the **final ShopLite reference build**:
the course's own ShopLite at v1.0.0, which takes "coupons the admin manages" through every step students will take.

::: ar
بنى الطلاب ShopLite مقرراً بعد مقرر: صفحات ثابتة، ونظام تصميم، وسلة مشتريات، و TypeScript، و Bootstrap، وتطبيق React، وواجهة REST مع MongoDB، و Docker، ومواصفات مربوطة بالاختبارات، وتكامل مستمر، وأسلوب عمل الفريق. وكانت كل ميزة حتى الآن تأتي مع تعليمات. أما مشروع التخرج فيرفعها: يختار كل طالب ميزة واحدة، ويكتب مواصفاتها، ويبنيها عبر النظام كله، ويثبتها بالاختبارات، ويصدرها، ويعرضها. تشرح هذه الجلسة الموجز والقائمة المطلوبة والمراحل ومعايير التقييم ودليل العرض، ثم تعرض النسخة المرجعية من ShopLite التي بنت ميزة "كوبونات يديرها المسؤول" خطوة بخطوة نموذجاً يحتذى.
:::

```slide
type: cards
title: "Today: everything you need to start"
cards:
  - title: "Brief"
    text: "One feature, idea to release."
    icon: "★"
  - title: "Checklist"
    text: "What must be true to pass."
    icon: "✓"
    color: teal
  - title: "Plan"
    text: "Spec, API, shop, release."
    icon: "→"
  - title: "Rubric"
    text: "Seven criteria and gates."
    icon: "▤"
    color: teal
  - title: "Demo"
    text: "A talk and a live demo."
    icon: "▶"
  - title: "Reference"
    text: "Coupons, from spec to v1.0.0."
    icon: "◆"
    color: teal
notes: |
  Hand out code/brief/ before the session or share the folder. Students need their own ShopLite repository open.
```

## Project Brief

### What the capstone asks

Each student takes **one feature from an idea to a release**, in their own ShopLite repository:

1. **Choose** a feature from the menu (or propose one of the same size).
2. **Specify** it in `docs/requirements/<feature>.md`: business rules, user stories, a use case, at least eight
   acceptance criteria. `npm run docs:check` passes; the instructor approves it before building starts.
3. **Build** it through the stack: the API (model, validation, routes, authorization, OpenAPI), the shop (RTK
   Query, accessible screens), and the pretend API so the shop's tests run without MongoDB.
4. **Prove** it: every criterion has a passing test named with its ID, `npm run trace` covers the new spec and the
   checkout spec, and coverage thresholds stay where they were.
5. **Work like a team of one**: an issue, a branch, small Conventional Commits, a pull request checked by CI, a
   review of your own diff, rebase and merge.
6. **Release** it as `v1.1.0`, with a CHANGELOG entry and a GitHub release; the stack still starts with `docker
   compose up`.
7. **Present** it: a short talk and a live demo that follows the use case.

Students start from their own ShopLite at milestone 9 and the `v1.0.0` they tagged in Course 13. A student whose
repository is broken can start from the course's milestone 9 reference, saying so in the README.

### The rules

- **Individual work.** Ideas can be discussed; the spec, code and tests are each student's own. Adapted code is
  named in a comment or the pull request.
- **AI assistants** are allowed as in a job: students must be able to explain every line, and `REFLECTION.md` says
  what they were used for (Course 01).
- **No lowering the bar**: no deleted or skipped tests, no lowered coverage thresholds, no disabled CI jobs. What
  can't be done goes into the spec's open questions and the presentation.
- **One feature, done completely**, is worth more than two half done. A stretch goal counts only once the feature
  meets the checklist.

### What is handed in

The repository link with the `v1.1.0` tag and GitHub release; the spec; the merged pull request with green CI;
`docs/capstone/PROPOSAL.md` and `REFLECTION.md`; the output of `capstone-check.mjs`; and the presentation in class.

### The feature menu

`brief/FEATURE-MENU.md` lists ten options. Every one touches the spec, the API, the shop, the pretend API and the
tests; sizes are **M** (a complete capstone) or **L** (bigger, eligible for the ambition credit once finished).

| # | Feature | Size | Interesting because |
|---|---|---|---|
| 1 | Order tracking | M | A status history, allowed transitions, a timeline |
| 2 | Back-in-stock alerts | M | One sign-up per email and product; triggered when stock goes from 0 |
| 3 | Saved addresses | M | Up to five per account, a default, checkout pre-filled |
| 4 | Wishlist in my account | M | Merging `localStorage` into the account on sign-in |
| 5 | Product questions | M | Customers ask, admins answer; limits on length and frequency |
| 6 | Sales dashboard | M | Aggregation pipelines; totals that match the orders exactly |
| 7 | Returns requests | L | Course 12's returns spec (RET-01 to RET-14), now with an API and screens |
| 8 | Product management | L | Admin pages, image upload with limits, hidden products kept for old orders |
| 9 | Arabic and right-to-left | L | Every string translated, `dir="rtl"`, `ar-EG` number formats, the API's messages |
| 10 | Your own idea | M or L | Approved through the proposal |

Coupons the admin manages isn't on the menu: it's the worked example.

**How to choose.** Pick the feature whose rules you can explain to a classmate in two sentences. Features 3, 4 and
8 change code students know well; 1, 2, 5 and 7 add new collections; 6 lives mostly in the database; 9 touches every
page. Two students may choose the same feature: their rules and code will differ.

::: task Task 01: choose and propose
Read the feature menu, choose one, and fill in `templates/PROPOSAL.md` as `docs/capstone/PROPOSAL.md` in your
ShopLite: the problem, what you'll build in the API and the shop, what you won't build, the three rules you expect to
be hardest, and your questions for the product owner. Pair with a neighbour: each explains their feature's rules in
two sentences; the other asks one question the proposal doesn't answer yet.
:::

::: solution
A proposal is good when someone else can tell what will exist at the end. For **back-in-stock alerts**, for
example: *API* a `StockAlert` collection (email, product, created, notified), `POST /api/products/:id/alerts` for
anyone, `GET /api/alerts` for admins, the alerts marked as notified when stock goes from 0 to more; *shop* a form on
sold-out product pages and a list in Store admin; *won't build* sending real emails (the admin's list stands in) and
alerts for products that are only low on stock; *hardest rules* one sign-up per email and product (a unique compound
index, and a friendly answer to the duplicate), the trigger only on the change from 0 (not every save), and keeping
emails private (only admins list them); *questions* how long an alert stays valid, whether signed-in customers sign
up with one click. Weak proposals list screens without rules, or promise everything on the menu.
:::

::: ar
يطلب مشروع التخرج من كل طالب أن يأخذ ميزة واحدة من الفكرة إلى الإصدار في مستودع ShopLite الخاص به: يختار الميزة من القائمة، ويكتب مواصفاتها بقواعد العمل وقصص المستخدمين وحالة استخدام وثمانية معايير قبول على الأقل، ويبنيها في الواجهة البرمجية والمتجر، ويثبت كل معيار باختبار ناجح يحمل رقمه، ويعمل بأسلوب الفريق عبر طلب دمج يفحصه التكامل المستمر، ثم يصدر النسخة v1.1.0 ويعرضها عرضاً حياً. العمل فردي، ومساعدات الذكاء الاصطناعي مسموحة بشرط أن يشرح الطالب كل سطر، ولا يجوز خفض المعايير بحذف الاختبارات أو تخفيض حدود التغطية. وتضم قائمة الميزات عشرة خيارات بحجمين: متوسط يكفي لمشروع كامل، وكبير يستحق درجة الطموح إذا اكتمل.
:::

```slide
type: section
title: Project Brief
subtitle: One feature from idea to release, on your own, in your own ShopLite
```

```slide
type: diagram
title: "From idea to release"
steps:
  - caption: "Seven steps, the same ones a product team takes for every feature."
    nodes:
      - { id: ch, label: "Choose", x: 0.2, y: 1.3, w: 1.4, h: 0.8, style: mist }
      - { id: sp, label: "Specify", x: 1.85, y: 1.3, w: 1.4, h: 0.8, style: accent }
      - { id: bu, label: "Build", x: 3.5, y: 1.3, w: 1.4, h: 0.8, style: teal }
      - { id: pr, label: "Prove", x: 5.15, y: 1.3, w: 1.4, h: 0.8, style: teal }
      - { id: pu, label: "Pull request", x: 6.8, y: 1.3, w: 1.6, h: 0.8, style: mist }
      - { id: re, label: "Release", x: 8.65, y: 1.3, w: 1.4, h: 0.8, style: accent }
      - { id: pe, label: "Present", x: 10.3, y: 1.3, w: 1.4, h: 0.8, style: accent }
    edges:
      - [ch, sp]
      - [sp, bu]
      - [bu, pr]
      - [pr, pu]
      - [pu, re]
      - [re, pe]
notes: |
  Every step has a course behind it: specs (12), API (09), shop (08), tests (12), workflow (13), Docker (11), prompts (01).
```

```slide
type: cards
title: "The rules"
cards:
  - title: "Individual"
    text: "Discuss ideas; write your own spec, code, tests."
    icon: "◎"
  - title: "AI allowed"
    text: "Explain every line; say what you used it for."
    icon: "✦"
    color: teal
  - title: "No lowering the bar"
    text: "No deleted tests, no lower thresholds."
    icon: "!"
  - title: "Done beats more"
    text: "One feature complete; stretch goals after."
    icon: "✓"
    color: teal
notes: |
  The "no lowering the bar" rule is a gate in the rubric: lowered thresholds make Tests and traceability "Missing".
```

```slide
type: cards
title: "The feature menu (M)"
cards:
  - title: "Order tracking"
    text: "History, transitions, timeline."
    icon: "1"
  - title: "Stock alerts"
    text: "One per email and product."
    icon: "2"
  - title: "Saved addresses"
    text: "Five per account, a default."
    icon: "3"
  - title: "Wishlist sync"
    text: "Saved to the account."
    icon: "4"
    color: teal
  - title: "Product Q&A"
    text: "Customers ask, admins answer."
    icon: "5"
    color: teal
  - title: "Sales dashboard"
    text: "Sales by day, top products."
    icon: "6"
    color: teal
notes: |
  M is a complete capstone. Each has rules worth testing: that's the test for an own idea too.
```

```slide
type: cards
title: "The feature menu (L and your own)"
cards:
  - title: "Returns"
    text: "Course 12's spec, built."
    icon: "7"
  - title: "Product management"
    text: "Admin pages, image upload."
    icon: "8"
  - title: "Arabic, RTL"
    text: "Every page, both directions."
    icon: "9"
  - title: "Your own idea"
    text: "Approved through the proposal."
    icon: "?"
    color: teal
notes: |
  L earns the ambition credit only if it's finished to Good or better everywhere. Coupons aren't on the menu: they're the worked example.
```

```slide
type: lab
label: Task 01
title: "Choose and propose"
goal: A feature chosen and a proposal someone else can picture.
tasks:
  - "Read brief/FEATURE-MENU.md; choose one"
  - "Copy templates/PROPOSAL.md to docs/capstone/"
  - "What you'll build, what you won't, the three hardest rules"
  - "Explain your rules to a neighbour in two sentences"
starter: code/templates/PROPOSAL.md
done:
  - "PROPOSAL.md committed on a branch"
  - "One question from your neighbour added"
notes: |
  Walk around: weak proposals list screens without rules. Ask "what does the API refuse?"
```

## Requirements Checklist

`brief/REQUIREMENTS.md` is the bar: **every box ticked to pass**. Students tick it in their pull request before
asking for review. Items marked ⚙ are checked by `capstone-check.mjs`; the instructor checks the rest.

| Area | What must be true |
|---|---|
| **Spec** | ⚙ A new spec that passes `docs:check`; ⚙ at least 8 criteria and a full use case; exact numbers in every rule; approved at C1 |
| **API** | A model with validation and indexes; zod on every body, query and parameter; authorization on every route (401, 403, 404 for someone else's data); ⚙ OpenAPI updated; atomic updates where concurrency matters; ⚙ lint, types and tests pass |
| **Shop** | RTK Query with cache tags; loading, empty and error states; labelled forms with a message per field and focus on the first problem; keyboard only and 320 px without sideways scrolling; the pretend API answers the new routes |
| **Tests** | ⚙ every criterion traced with `npm run trace`; ⚙ `npm run ci` green with thresholds unchanged; at least one test at the edge of a rule |
| **Workflow and release** | An issue and a merged pull request with green CI; ⚙ 8+ Conventional Commits; ⚙ an annotated `v1.1.0` with its CHANGELOG section; ⚙ `docker compose config` valid and seed data for the demo; ⚙ the README links the spec; ⚙ nothing uncommitted |
| **Presentation** | A live demo from freshly seeded data; `REFLECTION.md` written |

### capstone-check.mjs

The script runs the ⚙ checks on a repository without changing it, and prints each result with what to do about a
failure:

```bash
cd ~/shoplite
npm ci && npm ci --prefix api
cp api/.env.example api/.env
node <courses>/14-capstone/session-01/code/scripts/capstone-check.mjs . --skip-tests   # quick: Git, spec, docs, Docker
node <courses>/14-capstone/session-01/code/scripts/capstone-check.mjs . --report capstone-report.md
```

| Group | Checks |
|---|---|
| Workflow and release | W1 a start (tag `m9-quality`, else `v1.0.0`, or `--base`); W2 8+ commits; W3 Conventional Commits; W4 an annotated release tag after the start; W5 its CHANGELOG section; W6 a clean tree |
| Spec | S1 a new file in `docs/requirements/`; S2 it passes `check-docs`; S3 8+ criteria and a full use case; S4 the README names it |
| API and quality | A1 OpenAPI changed when routes did; Q1 coverage thresholds not lowered; Q2 lint and types; Q3 `npm run ci`; Q4 the API's lint, types and tests; Q5 `npm run trace` for every spec |
| Operations | O1 `docker compose config` |

The full run executes the shop's and the API's tests and the trace, so it takes a while; `--skip-tests` gives the
quick checks. It knows both versions of `trace.mjs`: Course 12's, which takes one spec (it runs it once per spec), and
the reference build's, which takes several. `scripts/selftest.mjs` checks the checker on a good and a bad repository
made from the reference ShopLite.

::: task Task 02: your baseline
On your own ShopLite, tag your milestone 9 if you haven't (`git tag -a m9-quality <commit> -m "Milestone 9"`), then
run `capstone-check.mjs . --skip-tests`. Read every ✗: which ones are expected at the start of the capstone, and which
point to something to fix now?
:::

::: solution
At the start, **expected** failures are W2 (no commits since milestone 9 yet), W4 and W5 (no `v1.1.0` yet), S1 and
S4 (no new spec). **Fix now**: W1 (no `m9-quality` tag: tag the commit Course 13's homework ended on, or pass `--base
v1.0.0`), W3 if old commits since the base aren't Conventional (only commits after the base count, so tagging the
right base usually fixes it), W6 (commit or ignore stray files), O1 (`cp api/.env.example api/.env`; if `docker
compose config` still fails, fix the Compose file before building anything). Q1 must pass from the start: nobody
should have lowered thresholds.
:::

::: ar
قائمة المتطلبات هي الحد الأدنى للنجاح: يجب تحقيق كل بنودها، ويتحقق منها الطالب في طلب الدمج قبل طلب المراجعة. وتشمل المواصفات والواجهة البرمجية (التحقق من المدخلات بـ zod، والصلاحيات على كل مسار، وتوثيق OpenAPI، والتحديثات الذرية عند التزامن) والمتجر (حالات التحميل والفراغ والخطأ، ونماذج يمكن الوصول إليها، والعمل بلوحة المفاتيح وعلى عرض 320 بكسل) والاختبارات المربوطة بكل معيار وأسلوب العمل والإصدار والعرض. البنود المعلّمة بعلامة الترس يفحصها السكربت capstone-check.mjs دون أن يغيّر شيئاً في المستودع، ويطبع لكل فشل ما يجب فعله، وهناك وضع سريع بالخيار ‎--skip-tests‎.
:::

```slide
type: section
title: Requirements Checklist
subtitle: What must be true to pass, and the script that checks much of it
```

```slide
type: cards
title: "Every box, to pass"
cards:
  - title: "Spec"
    text: "8+ criteria, exact numbers."
    icon: "▤"
  - title: "API"
    text: "zod, roles, OpenAPI."
    icon: "⇄"
    color: teal
  - title: "Shop"
    text: "States, labels, keyboard, 320 px."
    icon: "▣"
  - title: "Tests"
    text: "Every criterion traced; CI green."
    icon: "✓"
    color: teal
  - title: "Release"
    text: "Pull request, tag, Docker."
    icon: "⤴"
  - title: "Demo"
    text: "Live, with a reflection."
    icon: "▶"
    color: teal
notes: |
  brief/REQUIREMENTS.md has every item; ⚙ marks the ones the script checks. The instructor checks the rest by reading and trying.
```

```slide
type: code
title: "capstone-check.mjs"
lang: bash
file: code/scripts/capstone-check.mjs
steps:
  - caption: "**Prepare** the repository once."
    code: |
      cd ~/shoplite
      npm ci && npm ci --prefix api
      cp api/.env.example api/.env
  - caption: "**Quick checks**: Git, release, spec, docs, thresholds, Docker."
    code: |
      node <courses>/14-capstone/session-01/code/scripts/capstone-check.mjs . --skip-tests
      # ✓ W1  The capstone starts from m9-quality
      # ✗ S1  A new spec in docs/requirements/
      #       Add docs/requirements/<feature>.md (template: templates/FEATURE-SPEC.md)
  - caption: "**Everything**, with a report for the pull request."
    code: |
      node <courses>/14-capstone/session-01/code/scripts/capstone-check.mjs . --report capstone-report.md
      # ✓ Q5  npm run trace covers every spec (2)
      # 16 of 16 checks passed
notes: |
  Read-only: it runs the repository's own npm scripts. Every ✗ says what to do. The full run takes a while (both test runners and the trace).
```

```slide
type: lab
label: Task 02
title: "Your baseline"
goal: Know where your repository stands before you write a line.
tasks:
  - "Tag milestone 9 (m9-quality) if you haven't"
  - "Run capstone-check.mjs . --skip-tests"
  - "Sort every ✗: expected now, or fix now?"
  - "Fix the fix-now ones on main"
starter: code/scripts/capstone-check.mjs
done:
  - "Only W2, W4, W5, S1, S4 fail"
notes: |
  Common fix-now items: no base tag, stray files, api/.env missing for Compose.
```

## Milestones

`brief/MILESTONES.md` splits the work into four checkpoints. The instructor sets the dates; a checkpoint is a short
review of what's in the repository, not a presentation.

| | Milestone | Students show | Done when |
|---|---|---|---|
| **C1** | Proposal and spec | `PROPOSAL.md` and the spec on a branch, in a draft pull request | `docs:check` passes; the instructor approves the scope and rules or asks for changes |
| **C2** | The API | Model, routes, validation, authorization, OpenAPI, tests named with criteria | The API's tests pass; the trace shows the API's criteria covered |
| **C3** | The shop | Screens, RTK Query, the pretend API, the shop's tests | `npm run ci` and the trace pass; checked with a keyboard and at 320 px |
| **C4** | Release and presentation | Merged pull request, `v1.1.0` released, `REFLECTION.md`, the demo | `capstone-check.mjs` passes; the talk and demo in class |

### What each checkpoint is for

- **C1** is a conversation about rules. Students bring open questions; the instructor plays the product owner and
  decides. Changing a rule now costs a line; changing it at C3 costs a rewrite.
- **C2** looks at the trace. Red criteria are expected (the shop isn't built); the plan to turn them green is what's
  reviewed.
- **C3** shows the feature in the browser twice: with the pretend API (`VITE_API_MOCK=true`) and with the real one.
  Differences between them are bugs in one or the other.
- **C4** reads the release notes as a user would: what changed for them, not which files changed.

### Small pull requests

One pull request per milestone (spec, API, shop, release) is easier to review than one at the end, and each merges
into a `main` whose CI is green. Course 13's GitHub flow applies unchanged: issue, branch, Conventional Commits,
pull request with `Closes #…`, CI, self-review, rebase and merge.

::: ar
يقسّم ملف المراحل العمل إلى أربع نقاط مراجعة يحدد المدرب مواعيدها، وكل منها مراجعة قصيرة لما في المستودع وليست عرضاً. في المرحلة الأولى نناقش المقترح والمواصفات ويعتمدها المدرب بصفته مالك المنتج، لأن تغيير قاعدة الآن يكلف سطراً وتغييرها لاحقاً يكلف إعادة كتابة. وفي الثانية نراجع الواجهة البرمجية وتقرير التتبع، ومن الطبيعي أن تكون معايير المتجر حمراء. وفي الثالثة نرى الميزة في المتصفح مع الواجهة الوهمية ومع الحقيقية. وفي الرابعة نقرأ ملاحظات الإصدار كما يقرؤها المستخدم ونشاهد العرض. والأفضل طلب دمج صغير لكل مرحلة بدلاً من طلب كبير في النهاية.
:::

```slide
type: section
title: Milestones
subtitle: Four checkpoints - spec, API, shop, release - each a short review of the repository
```

```slide
type: diagram
title: "Four checkpoints"
steps:
  - caption: "Each ends with a merged pull request and a green main."
    nodes:
      - { id: c1, label: "C1 Proposal + spec", x: 0.2, y: 0.5, w: 2.6, h: 0.9, style: accent }
      - { id: c2, label: "C2 The API", x: 3.15, y: 0.5, w: 2.6, h: 0.9, style: teal }
      - { id: c3, label: "C3 The shop", x: 6.1, y: 0.5, w: 2.6, h: 0.9, style: teal }
      - { id: c4, label: "C4 Release + demo", x: 9.05, y: 0.5, w: 2.6, h: 0.9, style: accent }
      - { id: d1, label: "docs:check; approved", x: 0.2, y: 2.0, w: 2.6, h: 0.8, style: mist }
      - { id: d2, label: "API criteria traced", x: 3.15, y: 2.0, w: 2.6, h: 0.8, style: mist }
      - { id: d3, label: "ci + trace green", x: 6.1, y: 2.0, w: 2.6, h: 0.8, style: mist }
      - { id: d4, label: "capstone-check passes", x: 9.05, y: 2.0, w: 2.6, h: 0.8, style: mist }
    edges:
      - [c1, c2]
      - [c2, c3]
      - [c3, c4]
      - [c1, d1]
      - [c2, d2]
      - [c3, d3]
      - [c4, d4]
notes: |
  The instructor sets the dates. A missed checkpoint doesn't block the next, but its feedback comes too late to use.
```

```slide
type: compare
title: "One pull request, or four?"
left:
  label: "One at the end"
  color: accent
  title: "Hard to review"
  items:
    - "Thousands of lines at once"
    - "Feedback when it's too late"
    - "main red for a long time, or never touched"
right:
  label: "One per milestone"
  color: teal
  title: "Easy to review"
  items:
    - "Spec, API, shop, release"
    - "Each merged with green CI"
    - "Feedback while it's cheap"
notes: |
  Course 13's GitHub flow: issue, branch, Conventional Commits, pull request with Closes #, CI, self-review, rebase and merge.
```

## Grading Rubric

`brief/RUBRIC.md` gives **100 points in seven criteria**, plus up to **5 for ambition**. Each criterion is marked at
one of four levels: *Excellent*, *Good*, *Needs work*, *Missing*. To pass: **60 points and every checklist box**.

| Criterion | Points | Excellent looks like |
|---|---|---|
| 1. Spec | 15 | Exact numbers; criteria for every rule, edges and failures; exceptions match the code; open questions written |
| 2. API | 20 | Validation, authorization and errors like the rest of the API; atomic where it matters; OpenAPI complete |
| 3. Shop | 20 | Every state handled; accessible forms; keyboard and 320 px checked; pretend API matches the real one |
| 4. Tests and traceability | 15 | Every criterion traced; edge tests; API and shop tests; coverage at least as before |
| 5. Code quality and workflow | 15 | Clean lint and types; the project's structure and style; small Conventional Commits; a reviewed pull request |
| 6. Release and operations | 5 | Tagged and released; `docker compose up` with demo seed data; README updated |
| 7. Presentation and demo | 10 | The use case live, with an exception; one decision and one bug explained; answers from the code |
| Ambition | +5 | An L feature finished to *Good* or better everywhere, or a stretch goal done well |

### Gates

Some failures cap a criterion however good the rest is, because they mean the work can't be trusted yet:

- `npm run trace` fails → **Tests and traceability** at most *Needs work*.
- `npm run ci` fails at the tag → **Code quality and workflow** at most *Needs work*.
- The demo can't run from freshly seeded data → **Presentation and demo** at most *Needs work*.
- Thresholds lowered, tests deleted or skipped → **Tests and traceability** is *Missing*.

`capstone-check.mjs` prints the gates its results trigger.

### How marking works

1. Run `capstone-check.mjs` at the student's tag.
2. Read the spec, then the pull request's diff, then the tests named with each criterion.
3. Watch the demo with the spec open, and ask at least one question from the presentation guide.
4. Record a level and one sentence per criterion in `scoring-sheet.csv`: the sentence says what would raise the mark
   one level.

**A worked example.** A back-in-stock alerts capstone: a complete spec but no rule for how many sign-ups one email
may make (*Good*, 11); a secure API that answers 403 instead of 404 for another customer's alert (*Good*, 15); no
empty state on the admin list (*Good*, 15); every criterion traced but no test for stock going from exactly 0 to 1
(*Good*, 11); one very large commit (*Good*, 11); tagged, but the seed has no sold-out product to demo with (*Good*, 4);
a clear demo that skips the refused duplicate (*Good*, 7). Total **74**: a pass, with seven precise sentences on how to
reach *Excellent*. That row is the example in `scoring-sheet.csv`.

::: ar
تتضمن معايير التقييم مئة درجة موزعة على سبعة معايير: المواصفات، والواجهة البرمجية، والمتجر، والاختبارات والتتبع، وجودة الكود وأسلوب العمل، والإصدار والتشغيل، والعرض، إضافة إلى خمس درجات للطموح. ولكل معيار أربعة مستويات: ممتاز وجيد ويحتاج عملاً وغائب. والنجاح يتطلب ستين درجة واستيفاء كل بنود القائمة. وهناك بوابات تحدّ من الدرجة مهما كان الباقي جيداً: فشل التتبع يجعل معيار الاختبارات "يحتاج عملاً" على الأكثر، وفشل التكامل المستمر يفعل ذلك بمعيار الجودة، وخفض حدود التغطية أو حذف الاختبارات يجعل معيار الاختبارات "غائباً". ويسجل المدرب لكل معيار مستوى وجملة توضح ما يرفعه مستوى واحداً.
:::

```slide
type: section
title: Grading Rubric
subtitle: Seven criteria, four levels, gates, and five points for ambition
```

```slide
type: cards
title: "100 points (+5)"
cards:
  - title: "Spec · 15"
    text: "Numbers, edges, failures."
    icon: "1"
  - title: "API · 20"
    text: "Validated, authorized, atomic."
    icon: "2"
    color: teal
  - title: "Shop · 20"
    text: "States, accessible, 320 px."
    icon: "3"
    color: teal
  - title: "Tests · 15"
    text: "Every criterion traced."
    icon: "4"
  - title: "Quality · 15"
    text: "Clean code; release · 5."
    icon: "5"
  - title: "Demo · 10"
    text: "The use case, live."
    icon: "7"
    color: teal
notes: |
  Pass: 60 points and every checklist box. Ambition +5: an L feature finished to Good everywhere, or a stretch goal done well.
```

```slide
type: compare
title: "Gates: what caps a mark"
left:
  label: "Caps at Needs work"
  color: accent
  title: "Can't be trusted yet"
  items:
    - "npm run trace fails"
    - "npm run ci fails at the tag"
    - "The demo can't run from fresh data"
right:
  label: "Missing"
  color: accent
  title: "The bar was lowered"
  items:
    - "Coverage thresholds lowered"
    - "Tests deleted or skipped"
    - "CI jobs disabled to pass"
notes: |
  capstone-check.mjs prints the gates its results trigger, so nobody is surprised at marking.
```

```slide
type: quiz
question: "Trace passes, CI passes, but a coverage threshold went from 85 to 70. What happens to Tests and traceability?"
options:
  - "Nothing: the tests pass"
  - "At most Needs work"
  - "Missing: the bar was lowered"
  - "Excellent, if every criterion is traced"
answer: 2
explain: "Lowering thresholds, deleting or skipping tests makes the criterion Missing, whatever else is true."
```

## Presentation Guide

`brief/PRESENTATION.md` asks for a short talk and a live demo. The audience knows ShopLite as well as the presenter:
skip what they know, show what's new and why it's built that way.

### Six parts

1. **The problem**: the user story in the user's words, and why the shop needs it.
2. **The rules**: the three business rules that shaped the code most, with their numbers.
3. **The demo**: the spec's use case step by step, then **one exception** (a refused request, a limit reached).
   Narrate what the shop and the API do, not where you click.
4. **One decision**: two ways it could have been built, the one chosen, and why. A diagram or a few lines of code.
5. **One bug**: what went wrong, how it was found, the fix, the test that now guards it.
6. **Evidence and next**: the traceability report, the release, the spec's open questions.

About six slides and the demo.

### Preparing the demo

- A **fresh stack**: `docker compose down -v`, `docker compose up -d`, `docker compose run --rm seed`, so the demo
  starts from known data, and the seed contains what the demo needs (a sold-out product, a delivered order…).
- A **demo script** (`templates/DEMO-SCRIPT.md`) written from the use case: each step, what to type, what appears,
  which rule it shows. Practised twice.
- **Two browsers** (or a normal and a private window): the admin in one, a customer in the other.
- The browser **zoomed to 125–150%**; bookmarks and notifications hidden.
- **Backup screenshots** of each step in the slides' appendix, in case the network or Docker fails.
- `reports/traceability.md` open in a tab.

### Questions to expect

Show me the test for criterion X: why that Given? · What happens when two people do this at the same time? · Where
does the shop check this, and where does the API, and why both? · What does a guest see, or a customer who isn't the
owner? · Which rule was hardest to test? · What would you change if you started again? · What did an AI assistant
help with, and what did you have to fix?

::: ar
يطلب دليل العرض حديثاً قصيراً وعرضاً حياً من ستة أجزاء: المشكلة بكلمات المستخدم، وأهم ثلاث قواعد عمل بأرقامها، والعرض الحي الذي يتبع حالة الاستخدام خطوة بخطوة مع حالة استثناء واحدة على الأقل، وقرار واحد اتخذه الطالب وسببه، وخطأ واحد وكيف اكتشفه والاختبار الذي يحمي منه الآن، ثم تقرير التتبع والإصدار والأسئلة المفتوحة. وللاستعداد: نبدأ ببيانات مزروعة حديثاً، ونكتب نص العرض ونتدرب عليه مرتين، ونستخدم متصفحين للمسؤول والعميل، ونكبّر الشاشة، ونجهّز لقطات احتياطية لكل خطوة. ويتوقع الطالب أسئلة مثل: أرني اختبار هذا المعيار، وماذا يحدث إذا فعل شخصان ذلك في الوقت نفسه؟
:::

```slide
type: section
title: Presentation Guide
subtitle: Six parts, a demo that follows the use case, and the questions to expect
```

```slide
type: cards
title: "Six parts"
cards:
  - title: "Problem"
    text: "The user story, in their words."
    icon: "1"
  - title: "Rules"
    text: "Three, with their numbers."
    icon: "2"
  - title: "Demo"
    text: "The use case, then an exception."
    icon: "▶"
    color: teal
  - title: "Decision"
    text: "Two options, the choice, why."
    icon: "4"
  - title: "Bug"
    text: "Found how, fixed how, guarded how."
    icon: "5"
  - title: "Evidence"
    text: "Trace, release, open questions."
    icon: "✓"
    color: teal
notes: |
  The audience knows ShopLite: skip the tour, show what's new. Narrate what the system does, not where you click.
```

```slide
type: compare
title: "A demo that works on the day"
left:
  label: "Risky"
  color: accent
  title: "Whatever is in the database"
  items:
    - "Clicking around to find data"
    - "One browser, signing in and out"
    - "No plan B if Docker fails"
right:
  label: "Prepared"
  color: teal
  title: "A script from the use case"
  items:
    - "down -v, up, seed: known data"
    - "Admin and customer in two browsers"
    - "Backup screenshots in the appendix"
notes: |
  templates/DEMO-SCRIPT.md: each step, what to type, what should appear, which rule it shows. Practise twice.
```

## Final ShopLite Reference Build

The course's ShopLite is now at **v1.0.0, the capstone reference build**. It takes one feature, **coupons the admin
manages**, through the same four milestones students will follow. `code/reference/WORKED-EXAMPLE.md` walks through
it file by file; this section summarizes what to learn from it.

### Where it started

Three coupons were written into the code three times: in the shop's `src/lib/checkout.ts`, in the API's copy, and in
the pretend API. Changing a promotion meant a developer and a deployment, and the checkout spec had an open question:
*should WELCOME10 be limited to a customer's first order?*

### C1: the spec

`docs/requirements/coupons.md`: 7 rules, 3 stories, a use case, criteria CPN-01 to CPN-12. What to copy:

- **Scope says no**, in writing: no limit per customer, no combined coupons, no category coupons.
- **Rules carry numbers**: 1 to 90%, 3 to 20 letters and digits, never more than the subtotal.
- **Rules decide what nobody asked**: an inactive coupon answers like an unknown one (BR-4), so switching it off
  doesn't reveal it existed; a used coupon can't be deleted (BR-6), because orders refer to it.
- **Old behaviour is a criterion**: CPN-03 says the starter coupons give the same results as before, and the
  checkout spec's BR-3 and CHK-07 now point at the new spec.

### C2: the API

A `Coupon` model whose value is checked against its kind; a service with `lookUp`, `forOrder`, `redeem` and
`release`; routes with a rate-limited public lookup and admin-only management; the starter coupons seeded only into
an empty collection; OpenAPI updated; 12 tests.

```ts
// api/src/services/coupons.ts: one atomic update, so two orders can't both take the last use
export async function redeem(code: string, now = new Date()): Promise<void> {
  const taken = await Coupon.findOneAndUpdate(usable(code, now), { $inc: { uses: 1 } });
  if (!taken) {
    const why = (await problem(code, now)) ?? MESSAGES.usedUp;
    throw new HttpError(400, why, { coupon: why });
  }
}
```

**The decision worth presenting.** Reading `uses`, comparing it with `maxUses` and writing `uses + 1` lets two
simultaneous orders both take the last use. One `findOneAndUpdate` whose filter says "still usable" and whose update
increments the count is applied to one order at a time, so the second finds nothing. CPN-09's test sends both orders
with `Promise.all` and checks that one is placed and the other's stock is untouched. The order takes the stock first
and redeems the coupon second, giving both back if anything fails, so a sold-out order never uses up a coupon.

### C3: the shop

Shared arithmetic on a coupon's rules (`couponDiscount`, `checkoutSummary`, `describeCoupon`), with the three codes
turned into `STARTER_COUPONS` data; RTK Query endpoints with a `Coupon` tag; **Apply** at checkout (button or Enter),
the API's message on the field and a "spend more" hint; **Store admin → Coupons** with a form, uses, switches and
Delete; the pretend API with the same rules; 15 tests.

**Another decision: Apply, not a lookup as you type.** The checkout's NFR-1 says the summary updates as the shopper
types, without a request. Looking the code up on every key would break that, run into the rate limit and help anyone
guessing codes. So the code is checked once, on Apply.

### The bugs it found

1. **The admin page scrolled sideways at 320 px**, found by the checklist's 320 px check: the visually hidden
   "Delete" header was absolutely positioned and escaped its scrolling box. `position-relative` on the box fixed it.
2. **A coupon "ending 30 April" stopped on the morning of the 30th**: a date picker's `2027-04-30` is midnight at the
   start of the day. Both APIs now read a date-only value as the end of that day, and a test checks it.
3. **A test passed alone and failed in the full run**: it read the field's message before the API had answered.
   `waitFor` fixed it.
4. **An old test asserted the old behaviour**: it was changed on purpose, and the CHANGELOG names the change as
   breaking for the API.

### C4: release

`npm run ci` green (129 tests in Vitest and the same in Jest, thresholds unchanged), the API's 35 tests in both
runners, **27 of 27 criteria** traced across `checkout.md` and `coupons.md`, a `v1.0.0` CHANGELOG section in the users'
words, versions bumped, and `capstone-check.mjs` passing on a repository built from it.

::: task Task 03: your first rules and criteria
Copy `templates/FEATURE-SPEC.md` to `docs/requirements/<feature>.md`. Write the goal, the scope (with at least two
"out of scope" items), three business rules with numbers, one user story, and three acceptance criteria for those
rules, then run `npm run docs:check` (Course 12's script, or `node scripts/check-docs.mjs docs/requirements/<feature>.md`)
until it passes.
:::

::: solution
For back-in-stock alerts, the first rules could read: **BR-1** an alert can be left only on a product whose stock is
0; **BR-2** one alert per email and product: a second sign-up answers "You're already on the list for this product."
without creating another; **BR-3** when an admin changes the stock from 0 to 1 or more, every alert for that product
is marked notified with the date, and stays in the admin's list for 30 days. A criterion for BR-2: *Given* salma@example.com
already signed up for the lamp, *When* she signs up again with "SALMA@example.com ", *Then* the API answers 200 with
"You're already on the list for this product." and there is still one alert. `docs:check` typically complains first
about vague words ("quickly", "some"), criteria without a story reference, and a use case missing its **Exceptions**.
:::

::: ar
وصلت النسخة المرجعية من ShopLite إلى الإصدار v1.0.0، وأخذت ميزة "كوبونات يديرها المسؤول" عبر المراحل الأربع نفسها. بدأت المواصفات بقواعد ذات أرقام دقيقة، ونطاق يذكر ما لن يُبنى، وقواعد تحسم ما لم يسأل عنه أحد مثل أن الكوبون المعطّل يُعامل كأنه غير موجود. وفي الواجهة البرمجية كان القرار الأهم أن استهلاك آخر استخدام للكوبون يتم بتحديث ذري واحد حتى لا يأخذه طلبان في الوقت نفسه، مع اختبار يرسل الطلبين معاً. وفي المتجر اخترنا زر "تطبيق" بدلاً من البحث مع كل حرف. وكشف العمل أخطاء حقيقية، منها تمرير جانبي على عرض 320 بكسل وتاريخ انتهاء يبدأ من أول اليوم لا آخره. وانتهى بتتبع 27 معياراً من 27 وإصدار موثق في سجل التغييرات.
:::

```slide
type: section
title: Final ShopLite Reference Build
subtitle: Coupons the admin manages, from spec to v1.0.0 - the model for your feature
```

```slide
type: compare
title: "Before and after"
left:
  label: "Milestone 9"
  color: mist
  title: "Coupons in the code"
  items:
    - "Three codes written three times"
    - "A developer for every promotion"
    - "No limits, no end dates"
right:
  label: "v1.0.0"
  color: teal
  title: "Coupons in the database"
  items:
    - "The admin creates, limits, switches off"
    - "Checkout asks the API on Apply"
    - "Each order takes one use, atomically"
notes: |
  The open question in checkout.md ("limit WELCOME10?") started it. Per-customer limits stayed out of scope, written as an open question.
```

```slide
type: code
title: "The last use, atomically"
lang: ts
file: shoplite/api/src/services/coupons.ts
steps:
  - caption: "**The race**: read, compare, write lets two orders through."
    code: |
      const c = await Coupon.findOne({ code });
      if (c.uses < c.maxUses) {          // both orders read uses = 0
        c.uses += 1;                      // both write uses = 1
        await c.save();                   // two orders, one use
      }
  - caption: "**One update** whose filter says \"still usable\": MongoDB applies it to one order at a time."
    code: |
      const taken = await Coupon.findOneAndUpdate(usable(code, now), { $inc: { uses: 1 } });
      if (!taken) {
        const why = (await problem(code, now)) ?? MESSAGES.usedUp;
        throw new HttpError(400, why, { coupon: why });
      }
  - caption: "**The test** sends both orders at once (CPN-09)."
    code: |
      const send = () => request(app).post("/api/orders").send(orderFor([{ id: "mouse", qty: 1 }], { coupon: "LAST1" }));
      const results = await Promise.all([send(), send()]);
      expect(results.map((r) => r.status).sort()).toEqual([201, 400]);
      expect(await usesOf("LAST1")).toBe(1);
notes: |
  The same idea as the stock in Course 09. Stock first, coupon second, both given back on failure: a sold-out order never uses a coupon.
```

```slide
type: diagram
title: "Placing an order with a coupon"
steps:
  - caption: "Look up, take the stock, redeem, save: anything that fails gives back what was taken."
    nodes:
      - { id: lk, label: "Look up coupon", x: 0.2, y: 1.2, w: 2.3, h: 0.9, style: mist }
      - { id: st, label: "Take stock", x: 3.0, y: 1.2, w: 2.3, h: 0.9, style: teal }
      - { id: rd, label: "Redeem (atomic)", x: 5.8, y: 1.2, w: 2.5, h: 0.9, style: accent }
      - { id: sv, label: "Save order", x: 8.8, y: 1.2, w: 2.3, h: 0.9, style: teal }
      - { id: gb, label: "Give back stock and use", x: 5.0, y: 2.6, w: 4.1, h: 0.7, style: mist }
    edges:
      - [lk, st]
      - [st, rd]
      - [rd, sv]
      - [rd, gb]
      - [sv, gb]
notes: |
  The lookup comes first because the total decides cash on delivery; the redeem comes after the stock so a sold-out order doesn't spend a coupon.
```

```slide
type: cards
title: "Bugs it found"
cards:
  - title: "Sideways at 320 px"
    text: "A hidden header escaped its box."
    icon: "1"
  - title: "Ended a day early"
    text: "A date means the end of that day."
    icon: "2"
    color: teal
  - title: "Passed alone only"
    text: "Asserted before the API answered."
    icon: "3"
  - title: "Old test, old rule"
    text: "Changed on purpose, named breaking."
    icon: "4"
    color: teal
notes: |
  The first was found by the checklist, not a test. These are exactly the "one bug" stories the presentation asks for.
```

```slide
type: lab
label: Task 03
title: "Your first rules and criteria"
goal: A spec that already passes docs:check.
tasks:
  - "Copy templates/FEATURE-SPEC.md to docs/requirements/"
  - "Goal, scope with two out-of-scope items"
  - "Three rules with numbers; one user story"
  - "Three criteria; npm run docs:check until it passes"
starter: code/templates/FEATURE-SPEC.md
done:
  - "docs:check passes"
  - "Committed on your C1 branch"
notes: |
  docs:check complains first about vague words, criteria without a story reference, and a use case missing Exceptions.
```

## Next Steps

By the end of the session each student has a feature chosen, a proposal, a baseline run of `capstone-check.mjs`, and
the start of a spec that passes `docs:check`. Before **C1**: finish the spec (at least eight criteria, a full use
case), open a draft pull request with it and the proposal, and list the questions for the product owner.

::: mistakes
- Choosing the biggest feature on the menu and finishing none of it; or two features instead of one done well.
- A proposal that lists screens without rules: "an admin page for alerts" says nothing about what the API refuses.
- Rules without numbers ("recent orders", "a few addresses"): the tests can't be written, and `docs:check` refuses
  some of the words.
- Building before C1: rules change at the checkpoint, and the code is rewritten.
- One huge pull request at the end; commits like "update" or "final".
- Forgetting the pretend API: the shop works in the browser but its tests can't run.
- Lowering a coverage threshold "for now"; skipping a flaky test instead of fixing it.
- A demo started from whatever is in the database; no backup when Docker fails.
:::

::: discussion
1. The reference build made inactive coupons look exactly like unknown ones. Which feature on the menu needs a
   similar decision about what to reveal?
2. Which of your feature's rules must hold when two requests arrive at the same moment? How will you test it?
3. When should a capstone feature change an earlier spec, as coupons changed CHK-07? What must you update with it?
4. The rubric gives the API and the shop 20 points each, the spec and tests 15. Do you agree with the weights?
5. What's the smallest version of your feature that would still be worth releasing?
6. How will you know your pretend API answers like the real one?
:::

::: quiz
1. What must be handed in for the capstone?
2. What does a student start from, and which version do they release?
3. Why is coupons not on the feature menu?
4. What are the two sizes of features, and what does an L feature earn when finished?
5. Name four things `capstone-check.mjs` checks, and one thing it can't.
6. What does `--skip-tests` leave out, and why does the full run take longer?
7. How does the checker decide where the capstone started?
8. What is reviewed at C1, and why is it the cheapest moment to change a rule?
9. Why one pull request per milestone instead of one at the end?
10. What do you need to pass?
11. Name the three gates that cap a criterion at Needs work.
12. What makes Tests and traceability Missing?
13. What are the six parts of the presentation?
14. How do you make sure the demo starts from known data?
15. In the reference build, why does an inactive coupon answer like an unknown one?
16. How does the reference build stop two orders from taking the last use of a coupon?
17. Why does the order take the stock before it redeems the coupon?
18. Why does checkout look the coupon up on Apply rather than as the customer types?
19. How was the 320 px bug in the admin page found and fixed?
:::

::: answers
1. The repository with the `v1.1.0` tag and a GitHub release, the spec, the merged pull request with green CI, `PROPOSAL.md` and `REFLECTION.md` in `docs/capstone/`, the output of `capstone-check.mjs`, and the presentation in class.
2. Their own ShopLite at milestone 9 with the `v1.0.0` tag from Course 13 (or the course's milestone 9 reference); they release `v1.1.0`.
3. It's the worked example: the reference build takes it from spec to release.
4. M (a complete capstone) and L (bigger); a finished L feature, *Good* or better everywhere, can earn up to 5 ambition points.
5. Any four of: commits since the start, Conventional Commits, an annotated release tag and its CHANGELOG section, a clean tree, a new spec passing `check-docs` with 8+ criteria, the README naming it, OpenAPI updated with the routes, thresholds not lowered, lint and types, `npm run ci`, the API's tests, the trace, `docker compose config`. It can't judge accessibility in use, the quality of the rules, or the demo.
6. Lint, types, `npm run ci`, the API's tests and the trace; the full run executes both test runners for the shop and the API, then the trace.
7. The `--base` option, else the tag `m9-quality`, else `v1.0.0`.
8. The proposal and the spec; no code depends on the rules yet, so changing one costs a line instead of a rewrite.
9. Smaller diffs are reviewed properly, feedback arrives while it's cheap, and `main` stays green after each merge.
10. 60 points and every box in the requirements checklist.
11. The trace fails (Tests and traceability), CI fails at the tag (Code quality and workflow), the demo can't run from freshly seeded data (Presentation and demo).
12. Lowered coverage thresholds, or tests deleted or skipped to make CI pass.
13. The problem, the rules, the demo with an exception, one decision, one bug, the evidence and what's next.
14. `docker compose down -v`, `docker compose up -d`, then the seed, with seed data that contains what the demo needs.
15. So switching a coupon off doesn't tell anyone it ever existed (BR-4).
16. One `findOneAndUpdate` whose filter says the coupon is still usable and whose update increments `uses`: MongoDB applies it to one order at a time, so the second finds nothing.
17. So an order refused because a product sold out never uses up a coupon; whatever fails gives back both.
18. A lookup per key would break the checkout's NFR-1 (no request while typing), hit the rate limit and help someone guessing codes.
19. By the checklist's 320 px check: the visually hidden header was absolutely positioned and escaped the scrolling box; `position-relative` on the box fixed it.
:::

```slide
type: quiz
question: "Your capstone changes how checkout validates coupons. What else must change?"
options:
  - "Nothing: the old spec is history"
  - "The checkout spec's rules and criteria, and the tests that assert the old behaviour"
  - "Only the CHANGELOG"
  - "Delete the old tests so CI passes"
answer: 1
explain: "Specs stay true: update the rules and criteria they cover, change the tests on purpose, and name breaking changes in the CHANGELOG."
```

```slide
type: quiz
question: "Which is the best reason to look a coupon up on Apply instead of on every key?"
options:
  - "It's easier to code"
  - "RTK Query can't run on keypress"
  - "No request while typing (NFR-1), the rate limit, and no help to guessers"
  - "The API can't answer that fast"
answer: 2
explain: "The decision follows the spec's NFR-1 and the security of the codes, not convenience."
```

```slide
type: recap
items:
  - "One feature, idea to release: spec, API, shop, tests, pull request, v1.1.0, demo"
  - "The checklist is the bar; capstone-check.mjs checks the ⚙ items and names the gates"
  - "C1 spec, C2 API, C3 shop, C4 release: one pull request each"
  - "100 points + 5; pass with 60 and every box; gates cap what can't be trusted"
  - "Six-part talk; a scripted demo from fresh data, with an exception"
  - "The reference build: coupons from spec to v1.0.0, 27 of 27 criteria traced"
notes: |
  The last course. Before C1: finish the spec (8+ criteria, a full use case) and open a draft pull request with the proposal.
```
