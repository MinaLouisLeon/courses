# Hands-on: convert a JavaScript React app to TypeScript

This small ShopLite cart is written in JavaScript, and it has **five bugs**. All five are the kind TypeScript finds
before the code runs. Convert the app, one file at a time, and let the compiler find them.

```bash
npm run dev:hands-on            # see the app (and the bugs) in the browser
npm run task hands-on/starter   # tsc, then the 4 tests: they fail until the bugs are fixed
```

## Steps

1. **Run it first.** Open the app and note what's broken. Run the tests: they fail. (The white screen is bug 1.)
2. **Types first.** Create `types.ts` with `Product`, `CartLine`, `CartRow` (id, name, price, qty) and
   `CouponCode`.
3. **Data and logic.** Rename `products.js` → `products.ts` and `cart.js` → `cart.ts`. Type every function's parameters
   and return value. Fix what `tsc` reports.
4. **Components.** Rename each `.jsx` → `.tsx` (start with `CartRow`, then `CouponForm`, then `App`, then `main`). Write a
   props type for each, type the state (`status` should be a union), the events and the callbacks. Fix what `tsc`
   reports. Update imports (`./cart.ts`) and the script in `index.html`.
5. **Turn on the strict settings.** In `tsconfig.json`, remove `allowJs`, `checkJs` and `"noImplicitAny": false`, so
   the folder uses the shared strict settings. Fix the rest.
6. Run `npm run task hands-on/starter` until everything passes, and keep a list of the bugs you found and which step
   found each one.

`App.test.tsx` imports `./App` without an extension, so it works for both `App.jsx` and `App.tsx`.
