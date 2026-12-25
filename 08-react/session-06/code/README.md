# Session 6 code: React hooks

One Vite + React + TypeScript project. Install once:

```bash
cd code
npm install
npm run dev                            # the examples gallery at http://localhost:5173
npm run check                          # type-check the examples
npm test                               # every test, including examples/05-custom-hooks/hooks.test.ts
npm run task tasks/01-state-effects    # check one task: tsc on that folder, then its tests
```

| Folder | What's inside |
|---|---|
| `examples/01-state/` | `useState`: batching and functional updates, lazy initial state, objects and arrays |
| `examples/02-effects/` | `useEffect`: syncing the title, intervals and events with cleanups, fetching with `AbortController` |
| `examples/03-context/` | `createContext`, a provider, `useContext`, `use(Context)`, a `useTheme` hook |
| `examples/04-reducer/` | `useReducer` with typed actions and a lazy initialiser |
| `examples/05-custom-hooks/` | `useToggle`, `useLocalStorage`, `useDebouncedValue`, `useOnlineStatus`, `useProductSearch`, and their tests |
| `examples/06-more-hooks/` | `useId`, a ref for the previous value, `useLayoutEffect` |
| `tasks/01-state-effects/` | A stopwatch and a quantity picker |
| `tasks/02-context-reducer/` | A cart reducer and a cart context |
| `tasks/03-custom-hooks/` | `useLocalStorage`, `useDebouncedValue`, `useProductSearch` |
| `assignments/homework-six/` | A wishlist: reducer, context, persistence and components |
| `solutions/` | Solutions for every task and the homework |

`src/data/api.ts` is a pretend server whose `searchProducts(query, signal)` can be cancelled. Set `latency.ms`,
`slowQueries` and `failures.next` to try slow, out-of-order and failing requests.
