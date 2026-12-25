# Homework nine: the "New product" page

Admins need to add products. In `ProductCreatePage.tsx` (in this folder), build the page that the route
`/products/new` shows, using what the app already has:

1. A "← Products" link, an `<h1>New product</h1>` and the shared **`ProductForm`** with the submit label
   "Create product". It already checks the fields before sending.
2. Submitting calls the **`useCreateProduct()`** mutation (`src/features/products/queries.ts`). While it runs the
   form's button is disabled ("Saving…"). On success, go to the new product's page (`/products/<id>`), replacing
   the history entry.
3. If the server answers 422, show its message in an `role="alert"` paragraph and pass its `fieldErrors` to the form.
4. The list must show the new product (the mutation already invalidates the products queries).

The tests render the whole app with **your** page at `/products/new` (`withPage` in `src/test/renderApp.tsx`). To
try it in the browser, point the lazy import for `products/new` in `src/app/routes.tsx` at
`../../assignments/homework-nine/ProductCreatePage.tsx`.

```bash
npm run task assignments/homework-nine     # type check, then 6 tests
```

Rubric (10 points): the tests pass (6); the page reuses the form and the query hooks instead of duplicating them
(2); accessible errors (alerts, `aria-invalid`, `aria-describedby`) and no type errors or warnings (2).
