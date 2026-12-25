# Example 01: from a vague request to a testable spec

The request from the shop owner: *"Customers keep phoning about returns. Can we let them do it on the website?"*

`bad-spec.md` is a typical first draft. Run the checker on it:

```bash
node scripts/check-docs.mjs examples/01-requirements/bad-spec.md     # 16 problems
node scripts/check-docs.mjs docs/returns/FEATURE.md                  # the finished spec: no problems
```

Then compare it with `docs/returns/FEATURE.md`, the version the team approved, section by section.

| Part | Draft | Approved |
|---|---|---|
| Rules | "a reasonable time", "some products" | "until the end of the 14th day after delivery, in Cairo"; "opened audio products, for a change of mind" |
| Stories | "The system should support returns" (no user, no reason) | "As a customer, I want to return items online, so that I don't have to call support" |
| Use case | One step, no exceptions | 7 steps, 2 alternative flows, 3 exceptions |
| Criteria | "works correctly", "quickly" | "Given … 2026-12-01, When … 2026-12-16, Then refused with the last day, 2026-12-15" |

## INVEST: is a story ready?

| Letter | Question | US-1 Request a return |
|---|---|---|
| **I**ndependent | Can it be built without another story? | Yes: the refund display (US-2) can follow |
| **N**egotiable | Is it a goal, not a fixed design? | It doesn't say "a form with three dropdowns" |
| **V**aluable | Does a user or the business gain? | Fewer support calls |
| **E**stimable | Can the team size it? | The rules are known |
| **S**mall | Does it fit in a sprint? | Yes |
| **T**estable | Can we say when it's done? | Eight acceptance criteria |

## Ways to find the missing rules

- **Ask "what if…?"** for every rule: what if the order isn't delivered? Delivered at midnight? Partly returned already?
- **Example mapping**: a 25-minute meeting with four colours of cards: the story (yellow), its rules (blue), an
  example for each rule (green) and questions nobody can answer yet (red). Too many reds: the story isn't ready.
- **Concrete examples beat adjectives**: "a 200 discount on 2,150, returning one 350 mouse, refunds 317" settles a
  rounding argument before anyone writes code.
