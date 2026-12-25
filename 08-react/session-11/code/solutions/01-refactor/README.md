# Task 01: refactor safely

`ProductFilters.tsx` works, but it has the problems from today's code review: derived state synced with an effect,
`==`, `sort()` that mutates, index keys, loosely typed state, and logic you can't test without rendering. Refactor it
in small steps, running the tests after each one:

1. Write **`filterProducts(products, filters)`**: a pure function (search trimmed and case-insensitive, category,
   in-stock only, sort by price either way or keep the featured order) that never changes its input (`toSorted`).
2. Write **`useProductFilters(products)`**: it owns a `Filters` object and returns `{ filters, setFilter(key, value),
   reset(), results }`, with `results` memoized.
3. Make **`ProductFilters`** use the hook, with `key={p.id}`. Remove the effect and the extra state.

The first group of tests describes today's behaviour: it passes before you start, and must still pass at the end.

```bash
npm run task tasks/01-refactor     # type check, then 9 tests
```

Solution: `solutions/01-refactor/`.
