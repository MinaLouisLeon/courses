# Course 12: Functional Documentation & Unit Testing

One session, in two versions (Jest and Vitest), on writing down what software must do and proving that it does.
The running case is ShopLite's new **returns policy**: specified (business rules, user stories, a use case, acceptance
criteria RET-01 to RET-14), built test-first, and wired into a CI pipeline in which every acceptance criterion must
have a passing test. ShopLite reaches **milestone 9, part 1**: its checkout is specified and traced to tests, with CI.

| Session | Title | Guide | Slides | Code |
|---|---|---|---|---|
| 1 | Functional Documentation & Unit Testing | `session-01/instructor-guide-jest.pdf`, `…-vitest.pdf` | `session-01/slides-jest.pptx`, `…-vitest.pptx` | `session-01/code/jest/`, `code/vitest/` |

Rebuild after editing `content.md`: `npm run build -- 12-testing` (both versions). Teach from the version that matches
the runner your students use; the code, tasks and grading are identical.

In either code folder: `npm install`, then `npm test`, `npm run ci` (lint, types, spec check, coverage, trace) and
`npm run task tasks/<name>`.

## Topics

**Functional Requirements Documentation:** functional vs non-functional requirements · a lightweight feature spec
(goal, scope, business rules, stories, use case, criteria, NFRs, glossary, open questions) with IDs · user stories:
who/what/why, the three Cs, INVEST, splitting, epics, MoSCoW · use cases: actor, goal, preconditions, trigger, main
flow, alternative flows, exceptions, postconditions · acceptance criteria in Given/When/Then with real values and
boundaries; Definition of Done; example mapping · `check-docs.mjs` · Task 01 (specify order cancellation)

**Unit Testing Fundamentals:** what a unit is; the test pyramid and trophy · the runner (Jest 30 with Babel, or
Vitest) · TDD: red, green, refactor, test lists, triangulation; test-after and its risk (example 02) · setup,
exercise, verify, teardown; hooks; builders; dummy, stub, spy, mock, fake; fake timers; `it.each` (example 03) ·
FIRST, seven bad habits and their fixes, choosing examples that tell right from wrong, coverage vs mutation testing
(example 04) · Task 02 (cancellation test-first, graded by 9 mutants) · Task 03 (fix a flaky suite: 12 runs across
time zones, moments and orders, then 7 mutants)

**Integration of Testing and Documentation:** acceptance criteria as tests: IDs in test names, `npm run trace`, the
traceability matrix, living documentation, BDD tools · continuous integration, continuous testing and continuous
delivery; the pipeline; branch protection (example 05) · ShopLite milestone 9, part 1 · Homework

## Deprecated → Modern boxes

Big up-front requirements documents (IEEE 830) → lightweight specs that live with the code · requirements in email
threads → one reviewed spec per feature · `done` callbacks and real waiting → `async`/`await` and fake timers ·
Mocha + Chai + Sinon + nyc assembled by hand → an all-in-one runner · a testing phase at the end → continuous testing
· CI configured in a server's UI → pipelines as code

## ShopLite milestone 9, part 1

`shoplite/docs/requirements/checkout.md` (CHK-01 to CHK-15), `src/lib/checkout.acceptance.test.ts`, tagged shop and
API tests (plus a new API test for CHK-14), `scripts/check-docs.mjs` and `scripts/trace.mjs`, coverage thresholds
for the shop and the API, and `.github/workflows/ci.yml`. See `shoplite/MILESTONES.md`.

## Requirements

Node.js 22.18 or newer; a GitHub account for the homework (Actions and branch protection).
