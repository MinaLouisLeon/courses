# Task 02: async code, mocks and fake timers

Write tests for `src/components/CouponForm.tsx` (mock `src/api/client.ts`) and `src/components/SearchBox.tsx` (fake timers). The test files have an `it.todo` for each behaviour to test: replace them with real
tests.

```bash
npm run task tasks/02-async-mocks
```

The check runs your tests on the real code (they must pass), then on 5 **mutants**: copies of the code in
`mutants/`, each with one planted bug. A good test suite fails on every mutant ("caught"). A mutant that "survived"
means no test noticed that bug: read its first line, then add a test that would. Don't edit the mutants.

The solution is in `solutions/02-async-mocks/` (`npm run task solutions/02-async-mocks`).
