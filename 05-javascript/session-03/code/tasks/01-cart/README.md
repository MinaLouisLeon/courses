# Task 01: a pure cart

Write ShopLite's cart logic as **pure functions**: each takes a cart (an array of `{ id, qty }` lines) and returns a
**new** cart. Nothing is changed in place. The tests freeze their inputs, so `push`, `splice` or `line.qty++` throw.
ShopLite milestone 3 (Session 4) uses these functions, and React state works the same way.

## Check your work

```bash
cd 01-cart
node --test
```
