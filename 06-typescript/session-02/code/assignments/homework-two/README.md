# Homework two: a typed order system in modules

Build ShopLite's order handling across four modules. `types.ts` is given; write the other three.

## `repository.ts`: `Repository<T extends Entity>`

A generic in-memory store for anything with a read-only string `id`, kept in a private `Map`.

| Method | Does |
|---|---|
| `add(item)` | Stores it and returns `true`; returns `false` if the id exists |
| `get(id)` | The item, or `undefined` |
| `update(id, patch)` | `patch` is `Partial<Omit<T, "id">>` (the id can't change). Returns the updated item, or `undefined` |
| `remove(id)` | `true` if something was removed |
| `all()` | A **copy** of all items, as an array |
| `where(predicate)` | The items for which `predicate(item)` is true |

## `orders.ts`

- `orderTotal(order)`: the sum of `price × qty`.
- `class OrderService`, constructed with a `Repository<Order>`:
  - `place(customer, lines)`: creates `SL-1001`, `SL-1002`, … with status `"pending"`. Returns `Result<Order>`; an empty
    order is an error: `"An order needs at least one line"`.
  - `advance(id)`: pending → packed → shipped → delivered. Returns `Result<OrderStatus>` with the new status. Errors:
    `"No order SL-9"`, `"SL-1001 is already delivered"`, `"SL-1002 is already cancelled"`.
  - `cancel(id)`: only before shipping. Errors: `"Shipped orders can't be cancelled"`,
    `"Delivered orders can't be cancelled"`.
  - `byStatus(status)`: the orders with that status.

## `index.ts`

Re-export `Repository`, `OrderService`, `orderTotal`, and (with `export type`) the types. The tests import only from
`index.ts`.

```bash
npm test
```

## Rubric (15 points)

| Criterion | Points |
|---|---|
| `npm test` passes, including `types.check.ts` | 6 |
| `Repository` is generic with the `Entity` constraint; `update` uses `Partial<Omit<T, "id">>` | 3 |
| Private state (`#items`, the order counter); `all()` returns a copy | 2 |
| Modules: `import type` for types, a clean barrel, no circular imports | 2 |
| Errors returned as `Result` values, not thrown; no `any` | 2 |
