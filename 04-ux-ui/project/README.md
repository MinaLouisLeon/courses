# Course project: ShopLite UX audit and redesign proposal

ShopLite has been built (HTML course) and styled (CSS course). Before it becomes interactive in the JavaScript course,
the team needs to know **what to build next and why**. Students audit the real site, test it with real people, and
propose a redesign of the parts that matter most, backed by evidence.

| | |
|---|---|
| Site to audit | [`../../shoplite/`](../../shoplite/) (milestone 2): `cd shoplite`, `npm start` |
| Research to build on | Session 1 teaching data and personas: Layla (primary), Omar (secondary) |
| Kits | `../session-01/code/examples/02-research-kit/` and `../session-02/code/examples/07-usability-kit/` |
| Wireframe kit | `../session-02/code/examples/03-wireframes/wire.css` (or Figma, Penpot, Balsamiq, paper) |
| Work in | Teams of 2–3 |
| Hand in | One PDF report plus the prototype (files or a link) |

## Brief

"Our analytics show many people add to cart and never finish. We don't know why, and we have budget for about three
improvements in the next release. Tell us which three, show us what they'd look like, and prove they work."

## Deliverables

1. **Heuristic evaluation** of ShopLite with Nielsen's 10 heuristics: at least 10 problems, each with page, heuristic,
   severity (0–4) and a screenshot.
2. **Usability test** of the current site with at least 3 participants who match Layla or Omar: test plan, 3 task
   scenarios, observation notes, task success, SEQ per task and SUS per participant.
3. **Findings report**: problems from both methods merged, sorted by severity, with evidence and a recommendation.
   Include what works well.
4. **Three priorities**, chosen by severity × number of users affected × effort, and explained in a short table.
5. **Redesign** of the three priorities: a user flow, annotated low-fidelity wireframes (mobile first), and a clickable
   prototype.
6. **Second test**: the prototype tested with 3 new participants on the same tasks; compare success, SEQ and SUS with
   the first round, and fix what still fails.
7. **Hand-off notes for the JavaScript course**: for each priority, the states to build (loading, empty, error,
   success), the accessibility requirements (WCAG 2.2 AA), and any new design tokens.

## Checkpoints

| Checkpoint | After | Done when |
|---|---|---|
| A | Session 1 | Test plan written, participants recruited, first-round tests booked |
| B | Session 2, first half | Heuristic evaluation and first-round tests done; findings merged and sorted |
| C | Session 2, second half | Three priorities agreed; flows and wireframes drafted |
| D | One week later | Prototype tested in round two; report and hand-off notes submitted |

## Grading rubric (100 points)

| Criterion | Excellent | Points |
|---|---|---|
| Heuristic evaluation | 10+ real problems, correct heuristics, sensible severities, screenshots | 15 |
| Usability testing | Good scenarios (no button words), right participants, notes, success, SEQ, SUS | 20 |
| Findings and priorities | Merged, sorted, evidence for each; priorities justified by severity, reach and effort | 15 |
| Redesign | Flows and wireframes solve the priorities; annotations trace back to evidence; mobile first; all key states | 20 |
| Second round | Same tasks, comparison with round one, fixes for what still failed | 15 |
| Hand-off notes | States, WCAG 2.2 AA requirements, tokens; clear enough for a developer to build from | 10 |
| Presentation | Clear story: problem, evidence, design, result | 5 |

## Presentation (6 minutes per team)

1. The single most severe problem, shown with a real participant quote or clip.
2. The three priorities and why those three.
3. The redesign of one priority: before and after.
4. The numbers from round one vs round two (success, SEQ, SUS), with an honest note about sample size.

## Instructor notes

- The Session 2 heuristic-evaluation solution lists ten real problems in milestone 2; strong teams find most of them and
  some others. The severity-4 one (no Gharbia in the governorate list) is a good test of whether students actually tried
  Omar's task.
- Typical good priorities: delivery fee and day before the cart; a forgiving phone field and optional email; a real
  cart with confirmation and undo; order tracking and returns.
- Students who choose "make it prettier" as a priority without evidence should be sent back to their findings.
- The best hand-off notes become the starting brief for ShopLite milestone 3 in the JavaScript course.
