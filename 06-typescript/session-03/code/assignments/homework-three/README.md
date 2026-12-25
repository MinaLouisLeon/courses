# Homework three: a typed product browser

Build a small React product browser for ShopLite, typed from the network to the screen. `types.ts` is given (with
`ProductService`, a `ProductsState` discriminated union and a `Sort` type).

## `api.ts`

- `isProduct(value: unknown): value is Product`: checks every field's type (`was` is a number or `null`).
- `parseProducts(data: unknown): Product[]`: throws `"Expected a list of products"` for anything that isn't an array, and
  `"Product 2 is invalid"` (with the position, counting from 1) for a bad item.
- `createProductService(fetcher, url = "/products.json"): ProductService`: `list(signal)` calls `fetcher(url, { signal })`,
  throws `"HTTP 500"` for a failed response, and returns `parseProducts(await response.json())`. Taking the fetch function
  as a parameter makes the service easy to test.

## `useProducts.ts`

`useProducts(service)` returns `{ state, reload }`. `state` is a `ProductsState`: `loading` while the request runs, then
`ready` with the products or `error` with the message. Cancel the request with an `AbortController` when the component
unmounts. `reload()` runs the request again.

## `ProductBrowser.tsx`

`<ProductBrowser service={...} />`:

- Loading: `Loading products…`. Error: `Couldn't load products: <message>` in `role="alert"`, and a **Try again** button.
- Ready: a **Search** input (case-insensitive, trimmed, matches the name), a **Sort** select (`featured`, `price-asc`,
  `price-desc`), a `role="status"` line `Showing 2 of 3 products`, and a list with `<li>` items like
  `Arc LED desk lamp: 650 EGP`, or `No products match.`.
- Label the controls with `<label htmlFor>` so the tests (and screen readers) can find them by name.

```bash
npm run task assignments/homework-three
```

## Rubric (15 points)

| Criterion | Points |
|---|---|
| `npm run task` passes (types, type-level checks and tests) | 6 |
| Unknown data is checked (`unknown`, a type guard), never cast with `as` without checking | 3 |
| The state is a discriminated union, and each branch only uses what it has | 2 |
| Typed events, state and props; no `any` | 2 |
| Request cancelled on unmount; retry works | 2 |
