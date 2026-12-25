# Example 03: the structure of a unit test

| File | Shows |
|---|---|
| `four-phases.test.ts` | Setup, exercise, verify, teardown, with a real temporary folder created before and deleted after each test |
| `hooks-order.test.ts` | When `beforeAll`, `beforeEach`, `afterEach` and `afterAll` run (the last test checks the order) |
| `doubles.test.ts` | Dummy, stub, spy, mock and fake, each replacing one collaborator of `requestReturn` |
| `time.test.ts` | Fake timers: setting the clock, and skipping a retry's 1 s + 2 s waits |
| `tables.test.ts` | `it.each`: the return window checked day by day from a table |

```bash
npx vitest run examples/03-test-structure
```

A test has one reason to fail: one action, and assertions about its result. If a test needs a paragraph to set up,
move the setup into a builder (`test/factories.ts`) so the test shows only what matters to it.
