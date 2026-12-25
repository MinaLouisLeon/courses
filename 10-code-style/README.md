# Course 10: Code Style, Patterns and Best Practices

One session on the habits that make React code easy to read, review and change: formatting and linting a team
agrees on, components with one job, state in the right place, and performance you can measure. Every example comes
with tests that **measure** its point (render counts, lint findings, identical output before and after a refactor),
and every task is a **refactoring** checked the way a pull request would be: `npm run task` runs Prettier, ESLint
with no warnings, `tsc` and the tests. ShopLite's own code is the running example throughout.

| Session | Title | Guide | Slides | Code |
|---|---|---|---|---|
| 1 | Code Style, Patterns and Best Practices | `session-01/instructor-guide.pdf` | `session-01/slides.pptx` | `session-01/code/` |

Rebuild after editing `content.md`: `npm run build -- 10-code-style`.

In `session-01/code/`: `npm install`, then `npm run dev` (every example in the browser), `npm run check` (format,
lint, typecheck, test: what CI would run), `npm run example 01`–`04`, and `npm run task tasks/<name>`.

## Topics

**Code style and formatting:** what tools decide and what people decide · EditorConfig · Prettier (format on save,
one formatting commit, `.git-blame-ignore-revs`) · ESLint 10 flat config in layers: `@eslint/js`, typescript-eslint
with type information, eslint-plugin-react-hooks 7 (the React Compiler's rules), react-refresh,
eslint-config-prettier last · TypeScript 7 with TypeScript 6 aliased for typescript-eslint · oxlint and Biome ·
naming, TypeScript conventions, magic numbers, comments · editor, pre-commit hook (husky + lint-staged) and CI ·
Task 01: a style clean-up

**Component structure and organization:** folders by feature, colocation, one component per file, no barrels · one
job per component: rules, custom hooks, presentational components, the feature component · custom hooks ·
composition with `children` and slots · compound components (`Tabs`) · props design (unions, events out,
controlled or uncontrolled, rest props) · Task 02: split a 110-line component

**State management patterns:** kinds of state and where each lives · derived state · lifting up and moving down ·
reducers with discriminated unions and exhaustive checks · context split into state and dispatch, wrapped in hooks ·
stores and selectors (Redux Toolkit, Zustand, Jotai; a 30-line store with `useSyncExternalStore`) · server state as a
cache · URL state · Task 03: replace copied state and an effect with a reducer

**Best practices and performance optimization:** measure first (React Profiler, Performance panel, Core Web Vitals,
bundle analysis) · render less: colocate, children, `memo` with stable props · React Compiler 1.0 · keys · long lists
and virtualization · code splitting, dependencies, images · `useDeferredValue` and `useTransition` (INP) · effects
you don't need · error boundaries, accessibility and security · code review · Task 04: one render instead of forty ·
Homework: a style kit for ShopLite and a pull-request review

## Deprecated → Modern boxes

`.eslintrc`, the Airbnb config and `eslint-plugin-prettier` → flat config and `eslint-config-prettier` · TSLint →
typescript-eslint · default exports and `index.ts` barrels everywhere → named exports and direct imports · "put
everything in Redux" → a server cache, local state and a small store · `useMemo`/`useCallback` on everything →
measure, colocate, and the React Compiler

## Requirements

Node.js 22.18 or newer, VS Code with the Prettier and ESLint extensions, Chrome with React DevTools, and the
student's own ShopLite repository for the homework.
