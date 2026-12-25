# Task 02: route parameters and nested routes

1. `ProductPage.tsx`: read `productId` with `useParams` and show that product, or "Product not found".
2. `account.tsx`: `AccountLayout` (a heading, a nav and an `<Outlet />`) and `OrderPage` (reads `orderId`).
3. `AppRoutes.tsx`: `products/:productId`, and an `account` route with nested index, `orders`, `orders/:orderId` and
   `profile` routes.

```bash
npm run task tasks/02-params-nested     # type check, then 6 tests
```

Solution: `solutions/02-params-nested/`.
