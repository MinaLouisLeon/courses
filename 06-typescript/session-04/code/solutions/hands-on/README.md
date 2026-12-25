# Solution: hands-on conversion

The five bugs, and what found each one:

| Bug | Symptom | Found by |
|---|---|---|
| `PRODUCTS.find` can return `undefined` (a product no longer sold) | White screen: `Cannot read properties of undefined` | `strictNullChecks` (step 5) |
| `row.prize` instead of `row.price` | Total shows `NaN EGP` | Typing `CartRow` (step 3) |
| `onDelete` read, `onRemove` passed | Remove does nothing | The props type (step 4) |
| `row.qty + "1"` | Quantity 2 becomes 21 | `onQty: (id: string, qty: number) => void` (step 4) |
| `status === "sucess"` | No confirmation after applying a coupon | A union type for the status (step 4) |

`npm run task solutions/hands-on`: no type errors, all 4 tests pass.
