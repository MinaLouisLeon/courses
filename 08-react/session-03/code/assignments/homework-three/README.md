# Homework three: ShopLite's routes in data mode

Rebuild a few of ShopLite's routes in **data mode** in `routes.tsx`:

1. `productsLoader` and `productLoader`: load data before the page renders; the product loader throws a 404 with
   `data(...)` when the product doesn't exist.
2. `ProductsPage` and `ProductPage`: read the loader data with `useLoaderData`.
3. `ErrorPage`: the error element, using `useRouteError` and `isRouteErrorResponse`.
4. `routes`: the route objects, with a **lazy** admin route.

`Layout.tsx` (with a loading indicator from `useNavigation`) and `AdminPage.tsx` are given.

```bash
npm run task assignments/homework-three     # type check, then 7 tests
```

To see it in a browser, put the routes in `createBrowserRouter(routes)` and render `<RouterProvider>`, like
`examples/data-router/`.

Rubric (10 points): all tests pass (6); loaders return only what pages need, and 404s are thrown as responses (2);
typed `useLoaderData<typeof loader>()` with no `any` (2). The solution is in `solutions/homework-three/`.
