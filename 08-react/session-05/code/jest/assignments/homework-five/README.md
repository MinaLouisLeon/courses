# Homework five: test the checkout

Write tests for `src/components/CheckoutForm.tsx`, with the network answered by MSW (use `server.use()` for errors and to read the request). The test files have an `it.todo` for each behaviour to test: replace them with real
tests.

```bash
npm run task assignments/homework-five
```

The check runs your tests on the real code (they must pass), then on 6 **mutants**: copies of the code in
`mutants/`, each with one planted bug. A good test suite fails on every mutant ("caught"). A mutant that "survived"
means no test noticed that bug: read its first line, then add a test that would. Don't edit the mutants.

The solution is in `solutions/homework-five/` (`npm run task solutions/homework-five`).
