# Task 01: conditional rendering, lists and keys

In `lists.jsx`, write `StockNote` (three conditions, one of them "nothing"), `ProductList` (an empty message or a
keyed list) and `ProductGroups` (a description list grouped by category, with keyed Fragments).

```bash
npm run task tasks/01-conditional-lists     # 7 tests
```

One test reverses the list and checks that the lamp's `<li>` is the same DOM element: that only works with
`key={product.id}`. Solution: `solutions/01-conditional-lists/`.
