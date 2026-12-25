# Example 04: tests that help, and tests that hurt

`bad.test.ts` and `good.test.ts` test the same returns rules. The bad file is skipped unless you ask for it:

```bash
npx vitest run examples/04-best-practices                    # good.test.ts passes; bad.test.ts is skipped
SHOW_BAD=1 npx vitest run examples/04-best-practices         # some bad tests fail, depending on the day and zone
SHOW_BAD=1 npx vitest run examples/04-best-practices --sequence.shuffle   # and on the order
```

(PowerShell: `$env:SHOW_BAD=1; npx vitest run examples/04-best-practices`.)

| # | Mistake in `bad.test.ts` | Why it hurts | `good.test.ts` |
|---|---|---|---|
| 1 | Shared, mutable `order` | Tests depend on each other's order | A fresh order per test (`anOrder()`) |
| 2 | `new Date()` in data and checks | Different on every run: fails on some days | Fixed dates (`cairoNoon("2026-12-05")`) |
| 3 | Names like "test 1", "refund" | A failure doesn't say what broke | The requirement as a sentence |
| 4 | Expected value computed like the code | Repeats the code's mistakes; time-zone dependent | A literal worked out by hand |
| 5 | No assertion | Never fails; still counts as covered | Exact expected values |
| 6 | Spying on the function under test | Breaks on refactoring, catches no bugs | Checks the result only |
| 7 | Many weak checks and an unread snapshot | `toBeTruthy` accepts any wrong total | One behaviour, `toEqual` with every field |

## Good tests are FIRST

**F**ast (milliseconds: pure code, no network), **I**ndependent (any order, any subset), **R**epeatable (same result
on any day, computer and zone), **S**elf-validating (pass or fail, no reading logs), **T**imely (written with the code,
not months later).

## Coverage is a floor, not a goal

Coverage says which lines ran, not whether anything checked them: mistake 5 covers `refundFor` completely and would
pass with any bug inside it. Use coverage to find code with **no** tests; use **mutation testing** (Stryker plants
small bugs and checks that some test fails) to find tests that check nothing. The tasks in this session are graded
that way.
