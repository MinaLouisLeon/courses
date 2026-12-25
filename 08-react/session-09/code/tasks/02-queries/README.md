# Task 02: server state with TanStack Query

In `queries.ts`, write three hooks on top of the products API (`src/features/products/api.ts`):

1. **`useProducts(q)`**: a query under `productKeys.list(q)`, passing TanStack Query's `signal` to `getProducts`
   (so stale searches are cancelled), with `placeholderData: keepPreviousData`.
2. **`useProduct(id)`**: a query under `productKeys.detail(id)`.
3. **`useUpdateProduct(id)`**: a mutation that calls `updateProduct(id, input)`; on success it puts the saved product
   into the `productKeys.detail(id)` cache with `setQueryData` and invalidates every query starting with
   `productKeys.all`.

```bash
npm run task tasks/02-queries     # type check, then 5 tests
```

Solution: `solutions/02-queries/` (and the app's `src/features/products/queries.ts`).
