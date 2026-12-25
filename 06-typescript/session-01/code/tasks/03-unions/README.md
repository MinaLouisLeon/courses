# Task 03: unions and narrowing

Write four functions using literal types, `typeof` narrowing and a discriminated union: an order status label with an
exhaustive `never` check, a forgiving price parser, and a payment description and fee.

## Check your work

From the `code` folder (after `npm install` once):

```bash
cd tasks/03-unions
npm test
```

`npm test` runs `tsc` first (no type errors allowed), then the unit tests. `types.check.ts` contains type-level checks
(for example "this call must be an error"); don't edit it or the test file.
