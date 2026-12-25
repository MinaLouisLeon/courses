# Requirements checklist

Every box must be ticked to pass. `capstone-check.mjs` checks the ones marked ⚙ for you; your instructor checks the
rest. Tick them yourself in your pull request before you ask for a review.

## Spec

- [ ] ⚙ `docs/requirements/<feature>.md` is new and `npm run docs:check` passes for it (and still for `checkout.md`)
- [ ] ⚙ At least 8 acceptance criteria and one use case with a main flow, alternative flows and exceptions
- [ ] The rules are yours: every number and limit is written down (no "fast", "some", "etc.")
- [ ] Approved by your instructor before you started building (`docs/capstone/PROPOSAL.md` says when)

## API

- [ ] A Mongoose model with its own validation, and indexes for the queries the feature runs
- [ ] Every request body, query and parameter validated with zod, with one message per field
- [ ] Authorization on every route: who may read, who may change (401 for guests, 403 for the wrong role, 404 for
      someone else's data)
- [ ] ⚙ `openapi.yaml` describes the new routes
- [ ] Rules that must hold under concurrent requests use atomic updates (as orders do with stock)
- [ ] ⚙ The API's lint, type check and tests pass

## Shop

- [ ] RTK Query endpoints with cache tags, so the screens update after a change
- [ ] Loading, empty and error states on every new screen
- [ ] Forms with labels, an error message per field linked with `aria-describedby`, focus on the first problem
- [ ] Works with a keyboard only and at 320 px wide with no sideways scrolling
- [ ] The pretend API (`src/mocks/`) answers the new routes like the real API

## Tests and traceability

- [ ] ⚙ Every acceptance criterion has at least one passing test named with its ID: `npm run trace` with your spec
- [ ] ⚙ `npm run ci` passes, and coverage thresholds aren't lowered
- [ ] At least one test of a rule at its edge (the last unit, the last day, the maximum length)

## Workflow and release

- [ ] An issue and at least one pull request into `main`, merged after CI passed, `Closes #…` in its description
- [ ] ⚙ At least 8 commits since your milestone 9, all in Conventional Commits
- [ ] ⚙ An annotated tag `v1.1.0` (or later), with its section in `CHANGELOG.md`
- [ ] ⚙ `docker compose config` passes; `docker compose up` starts the stack and the seed includes what the
      feature needs to demo
- [ ] ⚙ The README says what the feature is and links its spec
- [ ] ⚙ Nothing left uncommitted

## Presentation

- [ ] A live demo that follows the spec's use case, from a freshly seeded database
- [ ] `docs/capstone/REFLECTION.md` written before the presentation
