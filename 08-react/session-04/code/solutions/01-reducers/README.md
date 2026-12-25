# Task 01: a reducer, selectors and a store by hand

Before Redux Toolkit, here's what it does for you. In `cart.ts`, write:

1. `cartReducer`: a **pure** reducer for the four actions in `actions.ts` (given). Never change the old state: the
   tests freeze it, so a mutation throws.
2. `selectCount` and `selectSubtotal`.
3. `createCartStore`: a store made with `legacy_createStore`.

```bash
npm run task tasks/01-reducers     # type check, then 7 tests
```

Solution: `solutions/01-reducers/`.
