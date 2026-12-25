# Session 1 code: React basics

One Vite + React project (JavaScript, `.jsx`) with Vitest and Testing Library. Install once:

```bash
cd code
npm install
npm run dev                                 # the examples gallery at http://localhost:5173
npm run task tasks/01-jsx-components        # check one task with its tests
npm test                                    # every test in the project
```

| Folder | What's inside |
|---|---|
| `examples/01-jsx/` | JSX rules, and the same elements written with `jsx()` and `createElement()` |
| `examples/02-components/` | Function components composed together; `children` |
| `examples/03-class-components/` | Class components with props and state, the old constructor style, and the hook version |
| `examples/04-props/` | Props of every kind, defaults, function props, spreading |
| `examples/05-state/` | `useState`, state as a snapshot, derived values, lifting state up |
| `examples/06-lifecycle/` | Every lifecycle method logged, a clock as a class and as a hook, an error boundary |
| `examples/07-rendering/` | `root.render()` every second (`/tick.html`), render and commit |
| `tasks/01-jsx-components/` | `Price`, `StockBadge`, `ProductCard` |
| `tasks/02-props-state/` | A picker with its own state, a controlled one, a summary, lifted state |
| `tasks/03-class-lifecycle/` | A countdown and an error boundary as classes |
| `assignments/homework-one/` | ShopLite's product page from small components |
| `solutions/` | Solutions for every task and the homework |
