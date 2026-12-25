# Task 02: classes and inheritance

Model ShopLite's payment methods with an abstract base class and three subclasses (`override`, `super`, `#private`,
`readonly`), an `Inventory` class with a private `Map`, a getter and a static constant, and a `checkout` function that
works with any payment method through the base type (polymorphism).

## Check your work

```bash
cd tasks/02-classes
npm test
```

`npm test` runs `tsc` (no type errors allowed, including the type-level checks in `types.check.ts`) and then the unit
tests.
