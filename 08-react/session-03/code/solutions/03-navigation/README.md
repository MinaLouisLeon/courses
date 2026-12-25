# Task 03: programmatic navigation, a route guard and search parameters

1. `guard.tsx`: `RequireAuth` redirects signed-out users to `/login`, remembering where they were going;
   `LoginPage` signs them in and navigates back there (or to `/account`), replacing the login page in the history.
2. `products.tsx`: `ProductsPage` keeps its category and sort **in the URL** with `useSearchParams`; `BackButton`
   goes back one step with `useNavigate`.

`auth.tsx` and `AppRoutes.tsx` are given.

```bash
npm run task tasks/03-navigation     # type check, then 7 tests
```

Solution: `solutions/03-navigation/`.
