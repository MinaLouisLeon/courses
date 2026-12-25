# Example 05: tests and documentation in continuous integration

`npm run ci` runs, in order, what the pipeline runs on every push and pull request:

| Step | Command | Fails when |
|---|---|---|
| Lint | `npm run lint` (oxlint) | Code with likely bugs |
| Types | `npm run typecheck` (`tsc`) | Type errors |
| Spec | `npm run docs:check` | A story, use case or criterion is incomplete or vague; a rule has no criterion |
| Tests + coverage | `npm run coverage` | A test fails, or coverage drops below the thresholds in `vitest.config.ts` |
| Traceability | `npm run trace` | An acceptance criterion has no test, or its test fails; writes `reports/traceability.md` |

`.github/workflows/tests.yml` runs the same steps on GitHub on Node.js 22, 24 and 26, and keeps the coverage and
traceability reports as a downloadable artifact.

## Make the pipeline red, then green

1. Run `npm run ci`: green.
2. In `src/returns/returns.ts`, change `RETURN_WINDOW_DAYS = 14` to `15`. `npm run ci`: the tests for RET-01 and
   RET-02 fail and the trace shows which criteria broke.
3. Undo it. Now rename the test `[RET-12] …` in `src/returns/dates.test.ts` and `src/returns/returns.test.ts`, removing
   the ID. `npm run ci`: every test passes, but the trace fails: RET-12 has no test any more.
4. Undo it. Add an acceptance criterion `RET-15` to `docs/returns/FEATURE.md`: the trace fails until a test names it.

## On GitHub

- **Branch protection** (Settings → Rules → Rulesets): require the "Tests" check to pass before merging into `main`,
  so nobody merges red.
- **Continuous testing** means the tests run on every change, not before a release: on your computer in watch mode,
  in a pre-push hook if the team wants one, and in CI on every pull request. A failure is found minutes after the
  change that caused it, by the person who made it.
- **Continuous delivery** adds the next steps after the tests: build, deploy to a test environment, deploy to
  production. Course 11's Docker workflow is an example; it only pushes an image after the tests pass.
