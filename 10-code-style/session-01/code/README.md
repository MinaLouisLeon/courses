# Session code: code style, patterns and best practices

A React 19 + TypeScript project set up the way a team would set it up: EditorConfig, Prettier, ESLint 10 (with
typescript-eslint and the React Hooks rules), oxlint as a fast second linter, Vitest and React Testing Library.

```bash
npm install                  # Node.js 22.18 or newer
npm run dev                  # every example in the browser: http://localhost:5173
npm run example 03           # one example's tests, with each point printed
npm run check                # format:check + lint + typecheck + test: what CI would run
npm run task tasks/02-split-component   # check a task: Prettier, ESLint (no warnings), tsc, tests
```

| Script                    | Runs                                                                                   |
| ------------------------- | -------------------------------------------------------------------------------------- |
| `format` / `format:check` | Prettier: write / only check                                                           |
| `lint`                    | ESLint, with type information (task starters excluded: they're meant to fail)          |
| `lint:fast`               | oxlint: the same kind of checks in milliseconds, plus accessibility rules (`jsx-a11y`) |
| `typecheck`               | `tsc` (TypeScript 7)                                                                   |
| `test`                    | Vitest: the examples and the solutions                                                 |

### Why two TypeScripts?

`tsc` is **TypeScript 7** (the native compiler). typescript-eslint still needs TypeScript 6's API, so
`package.json` installs both, the way the TypeScript team recommends: `"typescript"` is an alias for
`@typescript/typescript6` (what ESLint imports) and `"@typescript/native"` is TypeScript 7 (what `npx tsc` runs).

## Examples

| Folder            | Shows                                                                                                                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `01-style/`       | `messy.tsx` and `DeliveryNote.tsx`: the same component before and after a style pass. `lint-findings.tsx`: six bugs ESLint finds (`npx eslint --no-ignore examples/01-style/lint-findings.tsx`) |
| `02-structure/`   | A compound component (`Tabs.tsx`), a custom hook (`useDisclosure.ts`), and a feature split into data, logic and markup (`products/`)                                                            |
| `03-state/`       | Derived state vs an effect that copies it, a reducer with a discriminated union, context split into state and dispatch, and an external store with selectors                                    |
| `04-performance/` | Colocating state, `memo` with stable callbacks, keys, code splitting with `lazy`, and `useDeferredValue`, each with its renders counted                                                         |

## Tasks

Each task is a refactoring: the behaviour stays the same (the tests say so) while the code gets better.

| Task                       | What to do                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------- |
| `tasks/01-style-cleanup`   | Make a working but messy component pass Prettier and ESLint with no warnings          |
| `tasks/02-split-component` | Split a 110-line component into a hook and three components                           |
| `tasks/03-state-refactor`  | Replace copied state and an effect with a reducer and derived values (fixes two bugs) |
| `tasks/04-performance`     | Keys, colocation and memo: one render instead of forty                                |

Solutions are in `solutions/`. The homework (`homework/`) adds a style kit to your ShopLite and asks you to review
a teammate's pull request; a model review is in `solutions/homework/REVIEW.md`.
