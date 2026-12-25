# Task 03: refactor the checkout

`checkout.ts` has one long `calc` function full of `any`, magic strings and numbers, and one-letter names. Refactor it
**without changing what it does** (its tests must keep passing):

1. Add types: `PaymentMethod` (`"card" | "cod" | "wallet"`), `CouponCode` (`"WELCOME10" | "CAIRO15"`), and an
   `OrderSummary` interface (`subtotal`, `discount`, `delivery`, `paymentFee`, `total`).
2. Extract small functions: `subtotal(lines, products)`, `discount(amount, code | null, governorate)` (CAIRO15 only in
   Cairo), `deliveryFee(amount, governorate)` (free from 1000, 60 for Cairo, Giza and Alexandria, else 85),
   `paymentFee(amount, method)` (card 0, cash on delivery 10, wallet 1% rounded) and `orderSummary(...)`.
3. Name the magic numbers (`FREE_DELIVERY_FROM`), use a lookup table for coupons, and `===` everywhere.
4. Make `calc` a typed wrapper around `orderSummary`, and mark it `/** @deprecated Use orderSummary. */`.

Run the tests after **each** step: refactoring means small changes, each one checked.

## Check your work

```bash
npm run task tasks/03-refactor
```

`tsc` on the folder (including `types.check.ts`), then the tests with Vitest.
