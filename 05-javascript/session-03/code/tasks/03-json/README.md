# Task 03: save and load the cart

`localStorage` only stores strings, so the cart is saved as JSON. Write `saveCart` and a **defensive** `loadCart` that
never crashes on missing, broken or hand-edited data. ShopLite uses it in Session 4.

## Check your work

```bash
cd 03-json
node --test
```
