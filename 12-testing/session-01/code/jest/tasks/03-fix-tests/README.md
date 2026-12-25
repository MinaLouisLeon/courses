# Task 03: fix the tests

`returns.test.ts` tests the returns rules in `src/returns/`. Its author says "it passes on my machine", and usually
it does. Your job is to make it **trustworthy**: it must give the same result on any day, in any time zone and in any
order, and it must fail when the code has a bug. Change only `returns.test.ts` (you may import from
`test/factories.ts`); the code in `src/returns/` is correct.

    npm run task tasks/03-fix-tests

The check runs your tests:

1. in three time zones (Cairo, Kiritimati at UTC+14, Los Angeles at UTC−8),
2. at two pretend moments (00:30 on 2 December in Cairo, and a July afternoon in summer time),
3. in two shuffled orders,

and then against seven **mutants**: copies of `src/returns/` with one small bug each (a 15-day window, the UTC day
instead of Cairo's, rounding down, the hygiene rule ignoring "opened", delivery refunded for any fault, a Saturday-Sunday
weekend, already-returned items ignored). Each mutant must make at least one of your tests fail.

Things to look for: tests that share and change the same data; "now" in the data or the expected values; expected
values computed the way the code computes them; a mocked module that hides the logic it should test; assertions so
weak that any number passes; names that don't say what's checked; boundaries (the 14th and 15th day, 30 vs 31) that
nobody tested.

When it passes, keep the test names as sentences a product owner would understand.
