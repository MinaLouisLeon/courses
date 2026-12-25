# Capstone brief: ShopLite, your release

You have built ShopLite course by course: static pages, a design system, a cart in JavaScript, TypeScript, Bootstrap,
a React SPA, a REST API with MongoDB, Docker, a spec traced to tests, CI and a team workflow. The capstone asks you to
do what a developer on a real product team does every few weeks: **take one feature from an idea to a release**, on
your own, and show it working.

## What you'll do

1. **Choose one feature** from [`FEATURE-MENU.md`](FEATURE-MENU.md), or propose your own of the same size.
2. **Specify it** in `docs/requirements/<feature>.md`: business rules, user stories, a use case and at least 8
   acceptance criteria. `npm run docs:check` must pass. Your instructor approves the spec before you build.
3. **Build it through the whole stack**: the API (model, validation, routes, authorization, OpenAPI), the shop
   (RTK Query, pages or components, accessible forms), the pretend API (MSW) so the shop's tests run without MongoDB.
4. **Prove it**: every acceptance criterion has a passing test named with its ID; `npm run trace` covers your spec
   and the checkout spec; coverage thresholds stay where they are.
5. **Work like a team of one**: an issue, a branch, small Conventional Commits, a pull request that CI checks, a
   review of your own diff, rebase and merge.
6. **Release it** as `v1.1.0`: `CHANGELOG.md`, an annotated tag, a GitHub release; the stack still starts with
   `docker compose up`.
7. **Present it**: a short talk and a live demo that follows your use case ([`PRESENTATION.md`](PRESENTATION.md)).

## What you start from

Your own ShopLite repository at the end of Course 13: milestone 9 and your `v1.0.0` tag. If yours is broken or
incomplete, ask your instructor for the course's reference at milestone 9 and start from that; say so in your
README.

## The worked example

The course's own ShopLite is at **v1.0.0, the capstone reference build**: it takes "coupons the admin manages" through
every step above. Read [`../reference/WORKED-EXAMPLE.md`](../reference/WORKED-EXAMPLE.md) before you write your spec.
Copying its structure is expected; copying the coupon feature isn't allowed (it's not on the menu).

## Rules

- **Individual work.** Discuss ideas with classmates; write your own spec, code and tests. Name any code you adapted
  (from the course, documentation, a library's examples) in a comment or in your pull request.
- **AI assistants** (Course 01) may help you, as in the job: you must be able to explain every line in your pull
  request, and you say in `REFLECTION.md` what you used them for.
- **Don't lower the bar to pass**: no deleted tests, no lowered coverage thresholds, no skipped CI jobs. If something
  can't be done, write it in the spec's "Open questions" and say so in the presentation.
- **Scope**: one feature, done completely, is worth more than two half-done. A stretch goal counts only once the
  core feature meets the requirements checklist.

## What you hand in

| | Where |
|---|---|
| Repository link, tag `v1.1.0`, GitHub release | your ShopLite repository |
| `docs/requirements/<feature>.md` | in the repository |
| The pull request (or pull requests) with green CI | linked from the release notes |
| `PROPOSAL.md`, `REFLECTION.md` | `docs/capstone/` in the repository (templates in `../templates/`) |
| The output of `node capstone-check.mjs <your repo>` | pasted into the pull request or the release |
| Your presentation and demo | in class |

Grading: [`RUBRIC.md`](RUBRIC.md). What must be true to pass: [`REQUIREMENTS.md`](REQUIREMENTS.md). In which order:
[`MILESTONES.md`](MILESTONES.md).
