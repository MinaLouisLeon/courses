# Course 14 · Capstone

One session that hands out the capstone: each student takes one feature from idea to release in their own ShopLite,
alone, and presents it. `session-01/` has `content.md` (the source), `slides.pptx`, `instructor-guide.pdf` and
`code/`. Build with `npm run build -- 14-capstone/session-01` from the courses folder.

| Outline topic | Where |
|---|---|
| Project brief (with the feature menu) | `code/brief/BRIEF.md`, `FEATURE-MENU.md` |
| Requirements checklist | `code/brief/REQUIREMENTS.md`; the ⚙ items checked by `code/scripts/capstone-check.mjs` |
| Milestones | `code/brief/MILESTONES.md` (C1 spec, C2 API, C3 shop, C4 release and presentation) |
| Grading rubric | `code/brief/RUBRIC.md` (100 points + 5, gates), `code/scoring-sheet.csv` |
| Presentation guide | `code/brief/PRESENTATION.md`, `code/templates/DEMO-SCRIPT.md` |
| Final ShopLite reference build | `../shoplite/` at **v1.0.0**: coupons the admin manages; walkthrough in `code/reference/WORKED-EXAMPLE.md` |

**Decided for this track:** individual capstones; students release `v1.1.0` (their `v1.0.0` is Course 13's homework).

**Before the session:** share `code/brief/` and `code/templates/`; students need their ShopLite repository and Node.
`node code/scripts/selftest.mjs` (in `session-01/`) checks the checker against the reference build.
