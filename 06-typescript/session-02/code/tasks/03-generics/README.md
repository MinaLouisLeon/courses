# Task 03: generics

Turn placeholder signatures into generic ones: `last<T>`, `pluck<T, K extends keyof T>`, `groupBy<T, K>`, a
`Result<T, E = string>` union with `ok`/`err` helpers, `parseQty`, and a generic `Store<T>` class with subscribe and
unsubscribe. `types.check.ts` checks that the types come out exactly right, so `any` won't pass.

## Check your work

```bash
cd tasks/03-generics
npm test
```

`npm test` runs `tsc` (no type errors allowed, including the type-level checks in `types.check.ts`) and then the unit
tests.
