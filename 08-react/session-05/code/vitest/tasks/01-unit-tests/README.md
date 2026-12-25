# Task 01: unit tests

Write tests for `src/lib/cart.ts` (`subtotal`, `shippingFor`, `applyCoupon`) and `src/components/QuantityPicker.tsx`. The test files have an `it.todo` for each behaviour to test: replace them with real
tests.

```bash
npm run task tasks/01-unit-tests
```

The check runs your tests on the real code (they must pass), then on 5 **mutants**: copies of the code in
`mutants/`, each with one planted bug. A good test suite fails on every mutant ("caught"). A mutant that "survived"
means no test noticed that bug: read its first line, then add a test that would. Don't edit the mutants.

The solution is in `solutions/01-unit-tests/` (`npm run task solutions/01-unit-tests`).
