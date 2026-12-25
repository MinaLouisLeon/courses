# Session 2 code: conditional rendering, lists, forms, refs, HOCs and portals

One Vite + React project (JavaScript, `.jsx`) with Vitest and Testing Library. Install once:

```bash
cd code
npm install
npm run dev                                 # the examples gallery at http://localhost:5173
npm run task tasks/01-conditional-lists     # check one task with its tests
npm test                                    # every test in the project
```

| Folder | What's inside |
|---|---|
| `examples/01-conditional/` | `if` and early returns, the ternary, `&&` and the `0` gotcha, lookup objects, `null` |
| `examples/02-lists-keys/` | `filter` + `map`, index keys versus ids, keyed Fragments, resetting state with a key |
| `examples/03-forms/` | A controlled form with validation, an uncontrolled form with `FormData`, React 19 form actions |
| `examples/04-refs/` | DOM refs, callback refs, value refs, `ref` as a prop, `useImperativeHandle`, `createRef` |
| `examples/05-hoc/` | `withLoading` and `withAuth`, composed |
| `examples/06-portals/` | A modal and toasts rendered into `#overlays`; events bubbling through a portal |
| `tasks/01-conditional-lists/` | `StockNote`, `ProductList`, `ProductGroups` |
| `tasks/02-forms/` | `validate` and a controlled `DeliveryForm` |
| `tasks/03-refs-hoc-portals/` | `CouponInput`, `withLoading`, `Modal` |
| `assignments/homework-two/` | A product browser with filters and a quick-view dialog |
| `solutions/` | Solutions for every task and the homework |
