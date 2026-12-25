# Homework seven: a virtual list

ShopLite's admin page lists 2,000 products. Rendering 2,000 rows is slow; a **virtual list** renders only the
rows in view (plus a few, the *overscan*). In `VirtualList.tsx`:

1. **`visibleRange(scrollTop, height, rowHeight, count, overscan)`** returns `{ start, end }` (end not included):
   from `floor(scrollTop / rowHeight) - overscan` to `ceil((scrollTop + height) / rowHeight) + overscan`, kept inside
   `0…count`.
2. **`VirtualList`** renders a scrolling viewport `<div data-testid="viewport">` with `height` px and
   `overflow-y: auto`. Inside, a `<ul aria-label={label}>` as tall as **all** rows (`items.length × rowHeight`), with
   only the rows from `visibleRange`, each an absolutely positioned `<li>` at `top: index × rowHeight` with
   `aria-setsize` (the total) and `aria-posinset` (index + 1). Update the range on scroll. `overscan` defaults to 3.

```bash
npm run task assignments/homework-seven     # type check, then 6 tests
```

**Report (part of the grade):** in `REPORT.md`, profile the "Your tasks" tab with React DevTools' Profiler, first with
a plain `<ul>` of all 2,000 rows and then with your `VirtualList`. Give the commit durations you measured and a
screenshot of each flame graph, and say in two or three sentences what changed and why. In real projects, use a
library such as TanStack Virtual or react-window, which also handle rows of different heights.

Rubric (10 points): tests pass (5); the report with real measurements (3); clean, typed code with no warnings (2).
