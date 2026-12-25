# Session 4 code: Redux

One Vite + React + TypeScript project with Redux, react-redux, Redux Toolkit, RTK Query and Redux-Saga. Install once:

```bash
cd code
npm install
npm run dev                          # the examples gallery at http://localhost:5173
npm run check                        # type-check the examples
npm run task tasks/01-reducers       # check one task: tsc on that folder, then its tests
```

| Folder | What's inside |
|---|---|
| `examples/01-classic/` | Redux by hand: action types and creators, reducers, `combineReducers`, a logger middleware, `legacy_createStore`, selectors |
| `examples/02-react-redux/` | `Provider`, `useSelector`, `useDispatch`, and the older `connect()` |
| `examples/03-toolkit/` | `createSlice`, `configureStore`, typed hooks, `createSelector` |
| `examples/04-thunk/` | `createAsyncThunk` with loading and error states |
| `examples/05-saga/` | A debounced search with `takeLatest`, `delay`, `call` and `put` |
| `examples/06-rtk-query/` | `createApi`, generated hooks, caching, tags and a mutation |
| `tasks/01-reducers/` | A pure reducer, selectors and a store, by hand |
| `tasks/02-slice/` | The same cart as a slice, memoized selectors and connected components |
| `tasks/03-async/` | A thunk with a condition, a loading component, and a search saga |
| `assignments/homework-four/` | Product reviews with RTK Query |
| `solutions/` | Solutions for every task and the homework |

`src/data/api.ts` is a pretend server: set `latency.ms`, make the next request fail with `failures.next = true`, and
read request counts in `stats`. Install the Redux DevTools browser extension to watch actions in the examples.
