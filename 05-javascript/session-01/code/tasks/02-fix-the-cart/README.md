# Task 02: fix the cart total

`fix-the-cart.js` prints a wrong receipt. Find the bugs (there are at least five: a string price, a `+` that should be
`*`, a `>` that should be `>=`, `||` that should be `??`, string joining in the total line, plus `var` and `==`), fix
them, and make the output match.

## Check your work

```bash
cd 02-fix-the-cart
node fix-the-cart.js       # see your output
node --test        # compare with the expected output
```

Expected output:

```text
Subtotal: 3250 EGP
Delivery: 0
Coupon: 0%
Total: 3250 EGP
Big order: true
```
