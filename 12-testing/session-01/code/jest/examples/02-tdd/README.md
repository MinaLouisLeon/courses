# Example 02: test-driven development

`deliveryEstimate.test.ts` is written in the order the tests were added, and each test's comment says what
failed (red), what made it pass (green) and what was tidied (refactor). Run it in watch mode and follow along:

```bash
npx jest --watch examples/02-tdd
```

## The cycles

| Cycle | New test | Why it failed | The change that made it pass |
|---|---|---|---|
| 1 | Cairo, Monday 10:00 → Tue–Wed | No function | Return the expected object, hard-coded |
| 2 | Cairo, another Monday | Hard-coded dates | `addDays(orderedOn, 1)` and `2`: a second example forces the general rule (*triangulation*) |
| 3 | Giza, Thursday → Sun–Mon | Friday isn't a delivery day | `addBusinessDays`; refactor: the `NEAR` set |
| 4 | Aswan → 3–5 days | Every governorate got 1–2 | `NEAR.has(…) ? [1, 2] : [3, 5]` |
| 5 | Cairo, 15:00 | Afternoon orders not delayed | Dispatch the next business day after `CUTOFF_HOUR` |
| 6 | Friday morning | Dispatched on a Friday | Dispatch only on business days |

Each step is small enough that a failure points at the last few lines you wrote. The test list (things to test,
written before any code) grew as questions came up: "what about Friday?" became cycle 6.

## Test-after, for comparison

`test-after/couponTotal.ts` was written first and its tests afterwards, by reading the code. All three tests pass,
and one of them checks a bug: SAVE200 should need a 2,000 EGP order. Tests derived from the code repeat the code's
mistakes; tests derived from the requirement catch them.
