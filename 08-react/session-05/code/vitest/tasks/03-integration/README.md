# Task 03: integration tests

Write tests for the whole app in `src/app/App.tsx`, with the real store and router and the API answered by MSW. The test files have an `it.todo` for each behaviour to test: replace them with real
tests.

```bash
npm run task tasks/03-integration
```

The check runs your tests on the real code (they must pass), then on 5 **mutants**: copies of the code in
`mutants/`, each with one planted bug. A good test suite fails on every mutant ("caught"). A mutant that "survived"
means no test noticed that bug: read its first line, then add a test that would. Don't edit the mutants.

The solution is in `solutions/03-integration/` (`npm run task solutions/03-integration`).
