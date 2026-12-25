# Milestones

Four checkpoints, in order. Your instructor sets the dates; each checkpoint is a short review of what's in your
repository, not a presentation. A checkpoint you miss doesn't block the next one, but its feedback comes too late
to use.

| | Milestone | You show | Done when |
|---|---|---|---|
| **C1** | Proposal and spec | `docs/capstone/PROPOSAL.md` and `docs/requirements/<feature>.md` on a branch, in a draft pull request | `npm run docs:check` passes; the instructor approves the scope and the rules (or asks for changes) |
| **C2** | The API | Model, routes, validation, authorization, OpenAPI; tests named with the criteria they cover | The API's tests pass; `npm run trace` shows the API's criteria covered |
| **C3** | The shop | Screens, RTK Query, the pretend API, the shop's tests | `npm run ci` and `npm run trace` pass; checked with a keyboard and at 320 px |
| **C4** | Release and presentation | Pull request merged, `v1.1.0` tagged and released, `REFLECTION.md`, the demo | `capstone-check.mjs` passes; the talk and demo in class |

## What a good checkpoint looks like

- **C1:** the spec is the conversation. Bring the open questions you couldn't answer; the instructor plays the
  product owner and decides. Changing a rule now is cheap.
- **C2:** run `npm run trace` and show which criteria are still red. Red is expected here; the plan to make it green
  is what's reviewed.
- **C3:** show the feature in the browser with the pretend API (`VITE_API_MOCK=true`) and with the real one.
- **C4:** the release notes say what changed for users, not which files changed.

## The worked example's milestones

The course's ShopLite went through the same four steps for its coupons feature. The commits and files for each are
listed in [`../reference/WORKED-EXAMPLE.md`](../reference/WORKED-EXAMPLE.md).
