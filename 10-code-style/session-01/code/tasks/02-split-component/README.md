# Task 02: split a component

`CheckoutPanel.tsx` is one 110-line function: the cart lines, a coupon form, the delivery choice and the totals,
with all the state and rules mixed into the markup. Split it so that each piece has one job:

| File                | Exports                                           | Job                                                                                                                                                                                                                                                       |
| ------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `useCheckout.ts`    | `useCheckout(initialLines)`                       | All the state and rules. Returns `{ lines, changeQty(id, qty), coupon, applyCoupon(code), governorate, setGovernorate, totals: { subtotal, discount, delivery, total } }`. `applyCoupon` returns the error message, or `null` when the coupon was applied |
| `CartLines.tsx`     | `CartLines({ lines, onChangeQty })`               | The list, with −, + and Remove (Remove is `onChangeQty(id, 0)`)                                                                                                                                                                                           |
| `CouponForm.tsx`    | `CouponForm({ applied, onApply })`                | Its own input state; shows the error `onApply` returns                                                                                                                                                                                                    |
| `Totals.tsx`        | `Totals({ subtotal, discount, delivery, total })` | The `<dl>` of totals                                                                                                                                                                                                                                      |
| `CheckoutPanel.tsx` | `CheckoutPanel({ initialLines })`                 | Puts them together (and keeps the delivery `<select>`)                                                                                                                                                                                                    |

    npm run task tasks/02-split-component

checks it: Prettier, ESLint (for this task: at most **90 lines per file** and **50 per function**), tsc, the behaviour
tests in `CheckoutPanel.test.tsx` (they pass now: keep them passing) and the structure tests in `structure.test.tsx`
(they fail until your files exist). Don't change either test file, or `checkout.ts`.

Work in small steps and run the tests after each one: move the logic into the hook first (the panel still renders
everything), then move one piece of markup at a time.
