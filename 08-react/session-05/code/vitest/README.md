# Session 5 code: testing React with Vitest

The same small ShopLite (`src/`) and the same tests as the `../jest` folder, written for
**Vitest 5**. Install once:

```bash
npm install
npm test                               # every example and solution test
npm run test:watch                     # re-run on save
npm run coverage                       # which lines the tests run
npm run task tasks/01-unit-tests       # check your tests, including against the mutants
npm run dev                            # the app itself, with a pretend API, at http://localhost:5173
```

| Folder | What's inside |
|---|---|
| `src/` | The app under test: pure functions (`lib/cart.ts`), components, an API client, a Redux store, routes, MSW handlers |
| `test/setup.ts` | Runs before every test file: jest-dom matchers, MSW server, cleanup |
| `examples/01-unit/` | Pure functions: `describe`, `it`, `expect`, matchers, `it.each` |
| `examples/02-components/` | React Testing Library: render, queries by role, user-event, mock functions |
| `examples/03-async-mocks/` | Fake timers, module mocks, async queries, MSW for the API client |
| `examples/04-integration/` | The whole app with the real store and router; only the network is fake |
| `examples/05-snapshots/` | Snapshot and inline snapshot tests |
| `tasks/` | Write the tests; each task is checked against mutants (planted bugs) |
| `assignments/homework-five/` | Test the checkout form |
| `solutions/` | Solutions for every task and the homework |
