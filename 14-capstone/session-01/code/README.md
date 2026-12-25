# Course 14 · Capstone: code and documents

| Folder | What it is |
|---|---|
| `brief/` | What students get: `BRIEF.md` (the assignment), `FEATURE-MENU.md` (choose one), `REQUIREMENTS.md` (the pass checklist, ⚙ items checked automatically), `MILESTONES.md` (C1–C4), `RUBRIC.md` (100 points + 5, gates), `PRESENTATION.md` |
| `templates/` | Copied into the student's ShopLite: `FEATURE-SPEC.md` (Course 12's template), `PROPOSAL.md`, `DEMO-SCRIPT.md`, `REFLECTION.md` |
| `reference/WORKED-EXAMPLE.md` | The course's ShopLite v1.0.0 (the reference build, in `../../../shoplite/`): coupons the admin manages, milestone by milestone, with its decisions and the bugs it found |
| `scripts/capstone-check.mjs` | The automatic checks on a student's repository (read-only): Git and release, spec, OpenAPI, coverage thresholds, lint, types, `npm run ci`, the API's tests, `npm run trace` for every spec, Docker Compose |
| `scripts/selftest.mjs` | Builds a good and a bad repository from the reference ShopLite and checks that `capstone-check.mjs` passes and fails the right things |
| `scoring-sheet.csv` | One row per student; levels and one sentence of feedback per criterion (an example row) |

## Running the checks on a student's repository

```bash
cd <student's shoplite>
npm ci && npm ci --prefix api
cp api/.env.example api/.env              # Docker Compose needs it
node <courses>/14-capstone/session-01/code/scripts/capstone-check.mjs . --report capstone-report.md
```

Add `--skip-tests` for the quick checks only, and `--base <tag>` if the student didn't tag milestone 9 as
`m9-quality` (by default it uses `m9-quality`, else `v1.0.0` from Course 13). The full run takes a few minutes: it
runs the shop's and the API's tests in Vitest and Jest, then the trace. The API's tests download MongoDB once (or use
`MONGOMS_SYSTEM_BINARY`).

```bash
node scripts/selftest.mjs                  # checks the checker (Git and Node only)
```
