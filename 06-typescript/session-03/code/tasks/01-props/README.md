# Task 01: type the props

`ProductCard.tsx` has four working components with untyped props. Write a props type for each (a union for the badge
variant, `ReactNode` for children, an optional prop with a default, `ComponentProps<"button">` to extend a real button,
and a callback prop) and use it in the component.

## Check your work

From the `code` folder (after `npm install` once):

```bash
npm run task tasks/01-props
```

This runs `tsc` on this folder (type errors, including the type-level checks in `types.check.tsx`, fail the task) and
then the component tests with Vitest. You don't need to understand the test files yet: the React course covers testing.
