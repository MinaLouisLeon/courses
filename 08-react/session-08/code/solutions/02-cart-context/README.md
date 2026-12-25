# Task 02: context with a reducer

In `CartContext.tsx`, build the cart's provider from `cartReducer` (given):

1. **`CartProvider`**: `useReducer(cartReducer, …)` with an initialiser that reads `localStorage` (`STORAGE_KEY`)
   **once**, falling back to `[]` for missing or broken data; an effect that saves the cart on every change; and
   **two** providers: `CartStateContext` with the lines and `CartDispatchContext` with `dispatch`.
2. **`useCart()`** and **`useCartDispatch()`**: read their context, and throw `useCart must be used inside
   <CartProvider>` / `useCartDispatch must be used inside <CartProvider>` outside one.

Splitting state and dispatch means components that only dispatch (the Add buttons) never re-render when the cart
changes. The tests check that.

```bash
npm run task tasks/02-cart-context     # type check, then 5 tests
```

Solution: `solutions/02-cart-context/`.
