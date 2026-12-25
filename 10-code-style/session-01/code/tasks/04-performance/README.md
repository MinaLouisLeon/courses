# Task 04: a faster order board

`OrderBoard.tsx` shows 40 orders today and will show hundreds. Three of its tests fail:

- **Typing the courier note re-renders all 40 rows**, on every key.
- **Packing one order re-renders all 40 rows**: every row gets a new `onPack` function and a new `style` object.
- **Selections jump to the wrong order** after "Newest first": the rows are keyed by index.

Fix them in this order, and run the tests after each step:

1. **Keys**: key the rows by the order's id.
2. **Colocate**: move the courier note's state into its own small component. No memo needed for this one.
3. **Stable props, then memo**: `memo` the row, give it one stable `onPack` (`useCallback` with an updater function,
   so it doesn't depend on `orders`), and pass `packed` or work out the style inside the row instead of a new
   object each render.

Keep `useRenderCount("OrderRow")` in the row component: the tests count its renders.
`npm run task tasks/04-performance` must pass all four checks. Don't change the test file, `orders.ts` or
`renderLog.ts`.

Extra, not checked: open the board in the browser with 2,000 orders and record a typing session in the React
DevTools Profiler, before and after.
