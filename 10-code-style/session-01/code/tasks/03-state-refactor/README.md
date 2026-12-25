# Task 03: state that can't go out of sync

`BundleBuilder.tsx` keeps five pieces of state and an effect to keep them "in sync". Three of its tests fail:

- **"Add two" adds one.** `add` uses `items` from the render it was created in (a stale closure), so the second call
  overwrites the first.
- **The discount is one item late**: it appears only at the 4th item, and stays after going back to 2. The
  effect reads `count`, which still holds the previous value (ESLint's `exhaustive-deps` warns about it).

ESLint also reports `set-state-in-effect` for every `setX` inside an effect. Fix the design, not the symptoms:

1. Write `bundleReducer.ts`, exporting `emptyBundle`, `bundleReducer(state, action)` and `summary(state)`.
   The state holds `items: { key, product }[]` (and, if you like, a counter for making keys) and nothing that can be
   worked out from them; actions are `{ type: "added", productId }` and
   `{ type: "removed", key }`. Each item gets its own `key` (the same product can be in the bundle twice), adding
   to a full bundle or an unknown product returns the state unchanged. `summary` works out
   `{ count, subtotal, discount, total, isFull }`: derived, never stored.
2. Use it in `BundleBuilder` with `useReducer`. No effects, no copied state, keys from the item, not the index.

`npm run task tasks/03-state-refactor` must pass all four checks. Don't change the test files or `bundle.ts`.
