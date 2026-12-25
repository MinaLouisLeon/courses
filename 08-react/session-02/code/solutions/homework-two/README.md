# Homework two: a product browser

In `ProductBrowser.jsx`, build three components: `Filters` (a controlled filter form), `QuickView` (a dialog in a
portal) and `ProductBrowser` (owns the filters, derives the visible list, opens the quick view and returns the focus
to the button that opened it).

```bash
npm run task assignments/homework-two     # 5 tests
```

Rubric (10 points): all tests pass (6); the visible list derived from the filters rather than stored, and stable keys
(2); accessible form labels and dialog, and the focus handled with refs (2). The solution is in
`solutions/homework-two/`.
