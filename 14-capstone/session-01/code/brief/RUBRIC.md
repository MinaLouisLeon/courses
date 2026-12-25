# Grading rubric

100 points in seven criteria, plus up to 5 for ambition. Each criterion is marked at one of four levels; the points
for each level are in the table. **Pass: 60 points and every box in [`REQUIREMENTS.md`](REQUIREMENTS.md) ticked.**

## Gates

Some failures cap a criterion however good the rest is, because they mean the work can't be trusted yet:

- `npm run trace` fails for your spec → **Tests and traceability** at most *Needs work*.
- `npm run ci` fails on `main` at your tag → **Code quality and workflow** at most *Needs work*.
- The demo can't run from a freshly seeded database → **Presentation and demo** at most *Needs work*.
- Coverage thresholds lowered, tests deleted or skipped to make CI pass → **Tests and traceability** is *Missing*.

## Criteria

| Criterion | Points | Excellent | Good | Needs work | Missing |
|---|---|---|---|---|---|
| **1. Spec** | 15 | Rules with exact numbers; criteria cover every rule, including the edges and the failures; the use case's exceptions match what the code does; open questions written down | Complete and testable; a few edges or exceptions missing | Passes `docs:check` but rules are vague or criteria only cover the happy path | No spec, or it doesn't pass `docs:check` |
| | | 15 | 11 | 6 | 0 |
| **2. API** | 20 | Validation, authorization and errors as in the rest of the API; atomic where it matters; OpenAPI complete; no route trusts the browser | Works and is secure; small gaps in validation messages or docs | Works for the happy path; missing validation or authorization on some routes | Not built, or a route lets anyone change data |
| | | 20 | 15 | 8 | 0 |
| **3. Shop** | 20 | Every state handled (loading, empty, error, success); accessible forms; keyboard and 320 px checked; the pretend API matches the real one | Works and is accessible; one state or check missing | Works with the mouse on a wide screen only, or states missing | Not built, or broken |
| | | 20 | 15 | 8 | 0 |
| **4. Tests and traceability** | 15 | Every criterion traced; tests at the edges of rules; API and shop tests; readable names; coverage at least as before | Every criterion traced; few edge tests | Some criteria untraced or failing | No tests for the feature |
| | | 15 | 11 | 6 | 0 |
| **5. Code quality and workflow** | 15 | Clean lint and types; code in the project's structure and style (Course 10); small Conventional Commits; a reviewed pull request with a useful description; CHANGELOG for users | Mostly clean; a few large commits or a thin pull request | Lint or type problems, commits like "update", or pushed straight to `main` | No history to review |
| | | 15 | 11 | 6 | 0 |
| **6. Release and operations** | 5 | Tagged and released; `docker compose up` works with seed data for the feature; README updated | Tagged; small gaps in README or seed | Not tagged, or the stack doesn't start | Nothing released |
| | | 5 | 4 | 2 | 0 |
| **7. Presentation and demo** | 10 | Follows the use case live, including one exception; explains one decision and one bug; answers questions from the code | Clear demo; explanations brief | Demo partly works or skips the rules; hard to follow | No presentation |
| | | 10 | 7 | 4 | 0 |
| **Ambition** (extra) | +5 | An **L** feature finished to *Good* or better everywhere, or a stretch goal done well (deployed online, both test runners, a second spec) | | | |

## How marks are given

1. Run `node capstone-check.mjs <repository>` at the student's tag. Its ⚙ results decide the gates.
2. Read the spec, then the pull request's diff, then the tests named with each criterion.
3. Watch the demo with the spec open; ask at least one question from the questions in
   [`PRESENTATION.md`](PRESENTATION.md).
4. Fill in `../scoring-sheet.csv`: one row per student, the level for each criterion, and one sentence of feedback
   per criterion that says what would raise it one level.
