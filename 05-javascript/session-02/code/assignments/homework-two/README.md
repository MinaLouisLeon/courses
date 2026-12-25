# Homework two: checkout helpers

Write three functions in `checkout.js`. ShopLite's checkout page will use them in Session 4.

## 1. `couponDiscount(code, subtotal)` → number (EGP)

| Code | Discount |
|---|---|
| `WELCOME10` | 10% of the subtotal, rounded to a whole pound |
| `SAVE200` | 200 EGP if the subtotal is 1,000 or more, otherwise 0 |
| `FREESHIP` | 0 (it removes the delivery fee instead) |
| anything else, or empty | 0 |

Codes are not case-sensitive, and spaces around them are ignored. Use a `switch`.

## 2. `checkoutSummary({ subtotal, governorate, coupon })` → object

Return `{ subtotal, discount, delivery, total, cashOnDelivery }`:

- `discount` from `couponDiscount`. `coupon` is optional (default `""`).
- `delivery`: 0 with `FREESHIP`; 0 if the subtotal **after the discount** is 1,000 or more; otherwise 60 for Cairo,
  Alexandria and Giza, 85 elsewhere.
- `total` = subtotal − discount + delivery.
- `cashOnDelivery`: `true` if the total is 5,000 or less.

## 3. `receiptLines(summary)` → array of strings

```text
Subtotal: 2,300 EGP
Discount: -230 EGP        ← only when the discount is more than 0
Delivery: free            ← or "Delivery: 60 EGP"
Total: 2,070 EGP
Cash on delivery: yes
```

Numbers use thousands separators (`toLocaleString("en-US")` gives `2,300`).

## Check

```bash
node --test
```

All seven tests must pass. You may add helper functions that aren't exported (for example `deliveryFee`).

## Rubric (15 points)

| Criterion | Points |
|---|---|
| All tests pass | 6 |
| `switch` for coupons, `if`/`else` or `? :` for delivery, a loop or array building for the receipt | 3 |
| Small, well-named functions; no repeated logic (e.g. one place for the 1,000 rule) | 3 |
| No global variables changed inside functions; `const`/`let` used correctly | 3 |
