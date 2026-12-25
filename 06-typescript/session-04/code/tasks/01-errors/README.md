# Task 01: error handling

Write two custom error classes, a `toError` helper for `unknown` catch values, a function that throws a
`ValidationError`, a `describeError` function that turns any error into a customer-friendly message, and a `loadCart`
that wraps a JSON error with `cause`. The comments in `errors.ts` give the exact messages.

## Check your work

```bash
npm run task tasks/01-errors
```

`tsc` on the folder (including `types.check.ts`), then the tests with Vitest.
