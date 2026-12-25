# Session 8 code: the Context API

One Vite + React + TypeScript project. Install once:

```bash
cd code
npm install
npm run dev                          # the examples gallery at http://localhost:5173
npm run check                        # type-check the examples
npm run task tasks/01-locale         # check one task: tsc on that folder, then its tests
```

| Folder | What's inside |
|---|---|
| `examples/01-understanding/` | The same page with prop drilling and with context |
| `examples/02-creating/` | `createContext`, a typed default, a provider component, nested providers |
| `examples/03-consuming/` | `useContext`, `use`, `Consumer`, several contexts, who re-renders, a hook that throws |
| `examples/04-context-reducer/` | A cart with `useReducer`, separate state and dispatch contexts, and `localStorage` |
| `examples/05-selectors/` | A store in a context with selectors (`useSyncExternalStore`), the idea behind Zustand |
| `tasks/01-locale/` | English and Arabic: a locale context with `t()`, prices and right-to-left |
| `tasks/02-cart-context/` | The cart with a reducer, two contexts and persistence |
| `assignments/homework-eight/` | Toast notifications with a context and a reducer |
| `solutions/` | Solutions for every task and the homework |
