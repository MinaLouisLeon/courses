# Task 02: validate data from outside

Write a type guard (`isGovernorate`), an assertion function (`assertProduct`), a `parseProducts` that keeps the good
products and lists the problems, and a `parseCart` that never throws, for data read from `localStorage`. No `as` casts
on the data: the checks must prove the types.

## Check your work

```bash
npm run task tasks/02-validate
```

`tsc` on the folder (including `types.check.ts`), then the tests with Vitest.
