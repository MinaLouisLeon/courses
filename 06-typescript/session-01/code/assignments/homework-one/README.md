# Homework one: typed ShopLite models

ShopLite's JavaScript has no types: nothing stops a product without a price, or an order to "Tanta" (a city, not a
governorate). Write the types for its data in `models.ts`, then four small functions that use them. These types become
ShopLite's `types.ts` in milestone 4.

## Types

| Type | Shape |
|---|---|
| `Category` | `"Keyboards and mice" \| "Accessories" \| "Audio" \| "Bags"` |
| `Product` | Every field in `products.json`: `id` (read-only), `name`, `category`, `price`, `was` (a number or `null`), `stock`, `short`, `description`, `specs` (an object of string values: use `Record<string, string>`) |
| `GOVERNORATES` | All 27 governorates as a read-only array (`as const`) |
| `Governorate` | The union of the values in `GOVERNORATES`, worked out from the array (don't type them twice) |
| `CartLine` | `{ id, qty }`, with `id` read-only |

## Functions

| Function | Returns |
|---|---|
| `isOnSale(product)` | `true` when `was` is a number greater than `price` |
| `percentOff(product)` | The discount, rounded (lamp: 13); 0 when not on sale |
| `parseGovernorate(text)` | The matching `Governorate` (ignoring case and spaces) or `null` |
| `cartLines(cart, products)` | `{ id, name, qty, total }[]`, skipping ids that aren't in the catalogue. Write the return type yourself (a named type) |

```bash
npm test
```

`types.check.ts` also checks that the real `products.json` fits your `Product` type.

## Rubric (15 points)

| Criterion | Points |
|---|---|
| `npm test` passes (no type errors, all tests) | 6 |
| Types are exact: literal unions, `readonly`, `null` where the data has it, no `any` | 4 |
| `Governorate` is derived from `GOVERNORATES` with `as const` | 2 |
| Narrowing instead of `!` or `as` in your functions | 3 |
