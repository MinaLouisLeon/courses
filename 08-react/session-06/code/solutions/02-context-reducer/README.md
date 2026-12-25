# Task 02: useReducer and useContext

1. `cartReducer.ts`: a pure reducer for four actions (with the stock limit), plus `countOf` and `subtotalOf`.
2. `CartContext.tsx`: `CartProvider` keeps the cart with `useReducer` and provides it; `useCart()` reads it and
   throws a clear error outside a provider.

`CartWidgets.tsx` is given: it only uses `useCart()`.

```bash
npm run task tasks/02-context-reducer     # type check, then 7 tests
```

Solution: `solutions/02-context-reducer/`.
