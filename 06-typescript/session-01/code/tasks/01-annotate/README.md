# Task 01: add the types

`annotate.ts` is JavaScript-style code inside a `.ts` file. With strict mode on (the default), every untyped parameter
is an error. Add a type to each constant, parameter and return value, as the comments describe. The behaviour must stay
the same: the unit tests check that.

## Check your work

From the `code` folder (after `npm install` once):

```bash
cd tasks/01-annotate
npm test
```

`npm test` runs `tsc` first (no type errors allowed), then the unit tests. `types.check.ts` contains type-level checks
(for example "this call must be an error"); don't edit it or the test file.
