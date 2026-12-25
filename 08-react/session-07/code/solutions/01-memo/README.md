# Task 01: memo, useMemo and useCallback

`ProductBrowser` works, but it re-filters the catalogue (5 ms each time) and re-renders every card on every
keystroke and every click. Make it fast without changing what it shows:

1. `ProductCard.tsx`: wrap the component with `memo`.
2. `ProductBrowser.tsx`: `useMemo` for the filtered list; `useCallback` with a functional update for `add`.

The tests count renders with `countRender` and filter calls with `filterStats`.

```bash
npm run task tasks/01-memo     # type check, then 5 tests
```

Solution: `solutions/01-memo/`.
