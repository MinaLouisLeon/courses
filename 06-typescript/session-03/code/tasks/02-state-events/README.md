# Task 02: state, events, refs and a reducer

Type a cart reducer with a discriminated union of actions (and add the missing case, with a `never` check), a coupon
form with a union state, typed change and submit events and a typed `useRef`, and a quantity stepper with typed props and
a keyboard event.

## Check your work

From the `code` folder (after `npm install` once):

```bash
npm run task tasks/02-state-events
```

This runs `tsc` on this folder (type errors, including the type-level checks in `types.check.tsx`, fail the task) and
then the component tests with Vitest. You don't need to understand the test files yet: the React course covers testing.
