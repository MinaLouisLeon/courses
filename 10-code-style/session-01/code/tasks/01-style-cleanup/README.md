# Task 01: a style clean-up

`OrderSummary.tsx` works (its tests pass) but it would not get through a code review. Clean it up so that

    npm run task tasks/01-style-cleanup

passes all four checks: **Prettier**, **ESLint with no warnings**, **tsc** and the **tests** (which you must not
change). Behaviour stays exactly the same.

Things to fix (ESLint and Prettier will point at most of them):

- Formatting: run Prettier (`npx prettier --write tasks/01-style-cleanup`), then fix what's left by hand.
- Names: `order_line`, `set_open`, `Lines`, `sub`, `disc`, `del`, `fmt`… say what things are, in the project's
  conventions (PascalCase types, camelCase values, `UPPER_CASE` constants).
- Types: no `any`; a named props interface; `readonly` where nothing is changed.
- Magic numbers: 1500, 50, 85, 0.1, 1000, 500 become named constants.
- Logic: the nested ternaries become small functions in their own file (`pricing.ts`): a component file exports
  only components. `var`, `==`, an unused import, a `console.log`, the `for` loop, and the index used as a key.
- Keep `export function OrderSummary` and its props: the tests use them.
