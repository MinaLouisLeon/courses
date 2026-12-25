# Task 02: a slice, selectors and react-redux

The same cart as task 01, the Redux Toolkit way. `store.ts` (the store, its types and the typed hooks) is given.

1. `cartSlice.ts`: the four reducers, "mutating" the draft with Immer.
2. `selectors.ts`: `selectCount`, and memoized `selectLines` and `selectSubtotal` with `createSelector`.
3. `CartWidgets.tsx`: `AddToCartButton` and `CartSummary`, using `useAppSelector` and `useAppDispatch`.

```bash
npm run task tasks/02-slice     # type check, then 7 tests
```

The "Your tasks" tab of `npm run dev` shows your components. Solution: `solutions/02-slice/`.
