# Homework one: order summary

Write `order-summary.js`, a script that works out and prints the summary of one ShopLite order. Use only what you
learned in Session 1: `const` and `let`, numbers, strings, booleans, template literals, arithmetic, comparison and
logical operators, the conditional operator `? :`, and `Intl.NumberFormat`.

## The order

- Customer **Omar Fathy**, delivering to **Gharbia**.
- **2 × Calm H5 noise-cancelling headphones** at **2,300 EGP** each.
- Gift wrap: **yes**, 25 EGP per item.

## The rules

1. Subtotal = price × quantity, plus gift wrap (25 EGP per item) if chosen.
2. Delivery: **free** if the subtotal is 3,000 EGP or more. Otherwise 60 EGP for Cairo, Alexandria and Giza, and 85 EGP
   for every other governorate.
3. Delivery time: 1–2 working days for Cairo, Alexandria and Giza; 3–5 for the others.
4. Total = subtotal + delivery.
5. Cash on delivery is available only if the total is 5,000 EGP or less.

Store every input in a variable at the top so you could change the order (try 1 headphone, no gift wrap, Cairo) and get
a correct summary. Don't type any result by hand: calculate everything.

## Expected output

```text
Order for Omar Fathy, delivered to Gharbia
2 × Calm H5 noise-cancelling headphones
Gift wrap: yes
Subtotal: EGP 4,650
Delivery: free (3–5 working days)
Total: EGP 4,650
Cash on delivery: available
```

`node --test` compares your output with this. Then change the inputs and check the rules by hand.

## Rubric (10 points)

| Criterion | Points |
|---|---|
| Correct output (`node --test` passes) | 4 |
| Every value calculated from the inputs, nothing hard-coded | 2 |
| `const` / `let` used correctly, no `var`, `===` only | 2 |
| Clear names and readable formatting | 2 |
