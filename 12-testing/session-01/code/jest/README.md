# Session code: functional documentation and unit testing (Jest)

A Node.js + TypeScript project: ShopLite's **returns** feature, specified in `docs/returns/FEATURE.md` and built
test-first in `src/returns/`. Jest runs the TypeScript through Babel (`babel.config.json`). (The same project for Vitest is in `../vitest/`.)

```bash
npm install                  # Node.js 22.18 or newer
npm test                     # every test (the task starters are left out: they're meant to fail)
npm run coverage             # with coverage, and the thresholds CI enforces
npm run docs:check           # is the spec complete and testable?
npm run trace                # does every acceptance criterion have a passing test? → reports/traceability.md
npm run ci                   # all of it, as the pipeline runs it
npm run task tasks/02-tdd    # check a task
```

| Folder | What's there |
|---|---|
| `docs/returns/FEATURE.md` | The spec: goal, scope, 7 business rules, 3 user stories, a use case, 14 acceptance criteria (RET-01…), NFRs, glossary |
| `docs/templates/` | A blank feature template |
| `src/returns/` | The rules (`returns.ts`, `dates.ts`), the use case as a service with injected collaborators (`service.ts`), and their tests, named with criterion IDs |
| `test/factories.ts` | Test data builders: a valid order by default, change only what matters |
| `examples/01-requirements/` | A vague first draft (16 problems found by the checker), INVEST, example mapping |
| `examples/02-tdd/` | Six red-green-refactor cycles, in order; a test-after suite that approves a bug |
| `examples/03-test-structure/` | Setup, exercise, verify, teardown; hooks; dummy, stub, spy, mock and fake; fake timers; `it.each` |
| `examples/04-best-practices/` | Seven bad habits and their fixes (`SHOW_BAD=1` to run the bad ones); FIRST; coverage vs mutation |
| `examples/05-ci/` | A GitHub Actions workflow running `npm run ci` on three Node.js versions, and a red-then-green exercise |
| `scripts/` | `check-docs.mjs`, `trace.mjs` (shared spec reader `spec.mjs`), and `task.mjs`, the task checker |

## Tasks

| Task | What to do | Checked by |
|---|---|---|
| `tasks/01-spec` | Write the user stories, use case and acceptance criteria for order cancellation | The spec checker, plus the task's minimums |
| `tasks/02-tdd` | Build `cancelOrder` test-first from the criteria | Your tests pass and name every criterion; an acceptance check on your code; 9 mutants must be caught |
| `tasks/03-fix-tests` | Make a flaky, weak suite trustworthy | 12 runs in 3 time zones × 2 moments × 2 orders; 7 mutants must be caught |

Solutions are in `solutions/`. The homework (`homework/`) applies all of it to your own ShopLite.
