# Code review: `examples/01-code-review/before/CartSummary.tsx`

A good review comment says **what**, **why**, and **a suggestion**, and labels how important it is: **must**
(a bug or a risk), **should** (quality), **nit** (style, optional). Praise what's good too.

| # | Label | Comment |
|---|---|---|
| 1 | should | `props: any` turns off type checking for everything the component receives. Suggest an interface: `{ lines: CartLine[]; onRemove(id): void }`. |
| 2 | must | `total` and `shipping` are **derived** from `lines`, but kept in state and synced with an effect: an extra render each time, and they're wrong for one render. Compute them during render (`subtotalOf(lines)`). |
| 3 | should | `==` and `!` hide problems: a product id that's missing from `PRODUCTS` crashes the page. Use `===` and handle the missing case. |
| 4 | should | `999` and `60` are business rules hidden in a component. Name them (`FREE_SHIPPING_FROM`, `SHIPPING_FEE`) in one module with tests, so a change of policy is one edit. Also, `> 999` is a confusing way to write `>= 1000`. |
| 5 | must | `key={i}`: removing a line re-uses the wrong element (state and focus jump). Use `line.id`. |
| 6 | must | A `<span onClick>` can't be reached with Tab or activated with Enter, and screen readers announce "X". Use `<button type="button">` with an accessible name ("Remove Arc LED desk lamp"). |
| 7 | must | `lines.splice(i, 1)` mutates the array in state (and `props.lines`, which belongs to the parent). Also, copying a prop into state means the component ignores later changes. Let the parent own the lines and pass `onRemove`. |
| 8 | nit | "2300 EGP" vs "2,300 EGP": format with `Intl.NumberFormat`, the way the rest of ShopLite does. |
| 9 | must | An empty cart shows "Total: 60 EGP". Show "Your cart is empty." and charge no shipping (add a test). |
| – | praise | The total includes shipping, which customers asked for in the UX research (Course 04). |

The result is in `examples/01-code-review/after/`: the same behaviour, plus the fixes, with the rules in `cart.ts`
and their tests in `cart.test.ts`.
