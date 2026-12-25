# Task 01: routes and a layout

1. `Layout.tsx`: a header with a `<nav aria-label="Main">` of three `NavLink`s, and a `<main>` with an `<Outlet />`.
2. `AppRoutes.tsx`: a layout route rendering `Layout`, with an index route, `products`, `cart` and a catch-all `*`.

`pages.tsx` has the pages (don't change it).

```bash
npm run task tasks/01-routes     # type check, then 5 tests
```

The tests wrap `<AppRoutes />` in a `MemoryRouter`, which keeps the history in memory instead of the address bar.
Solution: `solutions/01-routes/`.
