# Task 03: async logic with a thunk and a saga

`searchSlice.ts` and `store.ts` are given. Write:

1. `productsSlice.ts`: `fetchProducts` with `createAsyncThunk` (and a `condition` that prevents duplicate requests),
   and the slice's `extraReducers` for pending, fulfilled and rejected.
2. `ProductList.tsx`: loads the products on mount; shows loading, error (with Try again) and the list.
3. `sagas.ts`: `runSearch` (debounce, `call`, `put`) and `watchSearch` (`takeLatest`).

```bash
npm run task tasks/03-async     # type check, then 8 tests
```

The tests set the pretend server's latency to 0 and count its requests (`stats`). Solution: `solutions/03-async/`.
