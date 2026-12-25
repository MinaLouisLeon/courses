# Homework three: an order report

ShopLite's admin wants a summary of recent orders. `orders.json` has five orders; `products.json` is the real
catalogue. Write six functions in `report.js`. Use array methods (`map`, `filter`, `reduce`, `find`, `toSorted`) and
objects; don't change the input arrays.

| Function | Returns |
|---|---|
| `orderTotal(order, prices)` | The items total of one order (`prices` is `{ mouse: 350, ... }`); no delivery |
| `activeOrders(orders)` | Every order whose status isn't `"cancelled"` |
| `revenue(orders, prices)` | The total of **delivered** orders only |
| `bestSellers(orders)` | `[{ id, units }]` for active orders, most units first; ties sorted by id (A–Z) |
| `ordersByCustomer(orders)` | `{ "Layla Hassan": 2, ... }`: active orders per customer |
| `report(orders, products)` | JSON text (2-space indent) of `{ orders, active, revenue, bestSeller, outOfStockOrdered }` |

- `bestSeller` is the **name** of the first product in `bestSellers`.
- `outOfStockOrdered` lists the **names** of products in active orders whose stock is 0, each once.

```bash
node --test     # 6 tests
node run.js     # prints the report
```

## Rubric (15 points)

| Criterion | Points |
|---|---|
| All tests pass | 6 |
| Array methods used where they fit (`filter`/`map`/`reduce`), no manual index loops where a method is clearer | 3 |
| Functions reuse each other (`revenue` uses `orderTotal`, others use `activeOrders`) | 3 |
| Inputs never changed; `toSorted` or a copy instead of `sort` on the input | 3 |
