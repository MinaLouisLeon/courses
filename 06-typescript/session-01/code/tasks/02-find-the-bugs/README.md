# Task 02: find the bugs

`find-the-bugs.ts` was moved from JavaScript to TypeScript, and `tsc` immediately reported five errors. Each error is a
bug that was already in the JavaScript version, silently giving wrong answers. Read each error message, work out the
bug, and fix the code. Don't change `types.ts`, and don't silence errors with `any`, `as` or `!`.

## Check your work

From the `code` folder (after `npm install` once):

```bash
cd tasks/02-find-the-bugs
npm test
```

`npm test` runs `tsc` first (no type errors allowed), then the unit tests. `types.check.ts` contains type-level checks
(for example "this call must be an error"); don't edit it or the test file.
