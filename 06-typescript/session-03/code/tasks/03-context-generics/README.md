# Task 03: context and generic components

Write a typed cart context (`null` default, a provider, and a `useCart` hook that throws outside the provider), a
generic `List<T>` component, and a generic `Select<T extends string>` whose `onChange` receives the exact option type.

## Check your work

From the `code` folder (after `npm install` once):

```bash
npm run task tasks/03-context-generics
```

This runs `tsc` on this folder (type errors, including the type-level checks in `types.check.tsx`, fail the task) and
then the component tests with Vitest. You don't need to understand the test files yet: the React course covers testing.
