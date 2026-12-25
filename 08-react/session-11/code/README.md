# Session 11 code: case studies and best practices

```bash
cd code
npm install
npm run dev                          # the examples gallery at http://localhost:5173
npm test                             # every test (with axe accessibility checks)
npm run task tasks/01-refactor       # check one task
```

| Folder | What's inside |
|---|---|
| `docs/REVIEW.md` | A worked code review of `examples/01-code-review/before/CartSummary.tsx` |
| `examples/01-code-review/` | The component before and after the review, with tests for the extracted rules |
| `examples/02-accessibility/` | Accessible tabs (roving tabindex), a `<dialog>`, a live region, tests with axe |
| `examples/03-modern-react/` | React 19: `useActionState`, `useFormStatus`, `useOptimistic`, `use`, `<Activity>`, `useEffectEvent` |
| `tasks/01-refactor/` | Refactor a working component behind characterization tests |
| `tasks/02-a11y/` | Make a product card and its dialog accessible |
| `assignments/homework-eleven/` | Product reviews with Actions and optimistic updates |
| `solutions/` | Solutions for every task and the homework |
