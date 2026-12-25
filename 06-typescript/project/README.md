# Course project: ShopLite milestone 4 (typed models)

At the end of the JavaScript course ShopLite works: a real cart, live search, delivery fees, checkout. Now students
rewrite its JavaScript in **strict TypeScript**. The site must look and behave exactly as before; what changes is that the
compiler checks every module, the data from outside is validated, and the bugs TypeScript finds along the way get fixed.

| | |
|---|---|
| Starter | `starter/` (tsconfigs, package scripts, `types.ts` and `validate.ts` with TODOs, the validation tests) |
| Reference build | [`../../shoplite/`](../../shoplite/) (milestone 4: `src/` compiled to `js/`) |
| Milestone 3 snapshot | `../../05-javascript/project/reference-m3-js.zip`, for students who need a fresh start |
| Uses | Sessions 1–4: types, unions, interfaces, generics, modules, type guards and assertion functions, strict settings, migrating JavaScript |
| Hand-in | A zip or a Git repository of the site, with `npm run typecheck` and `npm test` passing, plus a list of the bugs the compiler found |

## Brief

Move ShopLite's JavaScript into `src/` and convert it to TypeScript, one module at a time (Session 4's hands-on, at the
scale of a real site). `tsc` compiles `src/` to `js/`, so the HTML pages don't change. The milestone 3 tests become
TypeScript and run directly on the `.ts` files.

## Requirements

1. **Setup**: `tsconfig.json` from the starter (strict, `noUncheckedIndexedAccess`, `erasableSyntaxOnly`,
   `verbatimModuleSyntax`, `rewriteRelativeImportExtensions`); `npm run build:ts` compiles `src/` to `js/` with no errors.
   `js/` is committed so the site runs with `npm start` alone, and is never edited by hand.
2. **Data model** in `src/lib/types.ts`: `Product`, `CartLine`, `Cart`, `CartRow`, `SortOrder`, `ProductFilters`,
   `CouponCode`, `CheckoutSummary`, `PaymentMethod`, `OrderStatus` and `Order`. Other modules import their types from
   here (`import type`); no object shapes written inline twice.
3. **Governorates**: `GOVERNORATES` declared `as const`, `type Governorate = (typeof GOVERNORATES)[number]`, and an
   `isGovernorate` type guard used wherever a governorate comes from a form or `localStorage`.
4. **Pure modules** (`src/lib/`): every function has typed parameters and return types; unions instead of loose
   strings (sort order, coupon codes); `switch` statements are exhaustive.
5. **Validation**: `src/lib/validate.ts` with `assertProduct` (an assertion function) and `parseProducts`, passing
   `tests/validate.test.ts`. `loadProducts` returns `Promise<Product[]>` built from `parseProducts`, logs skipped
   products, and throws if none are valid. The saved cart is loaded with a type guard, never cast.
6. **Typed DOM code** (`src/pages/`, `src/app.ts`): no `!` non-null assertions and no `as` casts on elements. Look
   elements up with helpers that check their type (for example `byId("cart", HTMLElement)`, `field(form, "mobile",
   HTMLInputElement)`) and narrow `event.target` with `instanceof`. `el()` returns the right element type for its tag.
   The `cart:change` custom event is declared in `DocumentEventMap`.
7. **The menu** (`src/menu.ts`) stays a classic script (the starter's `"moduleDetection": "legacy"`).
8. **Tests**: the milestone 3 tests converted to `.ts` (importing `../src/lib/*.ts`), plus the validation tests; `npm test`
   and `npm run typecheck` pass.
9. **No escape hatches**: no `any`, no `@ts-ignore`, no `@ts-nocheck`. Any `@ts-expect-error` has a reason.
10. **Same site**: every feature works exactly as in milestone 3, with no console errors; the service worker cache is
    renamed (`shoplite-m4-v1`) and lists any new files (such as `js/lib/validate.js`).
11. **Bug report**: a short `BUGS.md` listing each bug the compiler found during the conversion, the error message, and
    the fix. (The reference conversion found two in the checkout summary.)
12. **Bonus**: build an `Order` object from the checkout form and show it in the console before submitting; or add a
    small `.d.ts` file describing the training server's response.

## Steps

1. Copy the starter files in, merge `package.json`, `npm install`.
2. Move `js/lib`, `js/pages`, `js/app.js` and `js/menu.js` into `src/` (see `starter/README.md`).
3. Fill in `types.ts`. Convert the leaf modules first: `money`, `delivery`, `phone`, then `cart`, `products`,
   `storage`, `checkout`. Rename each to `.ts`, change its imports to `./money.ts` style, fix what `tsc` reports.
4. Write `validate.ts` until `node --test tests/validate.test.ts` passes. Convert the other tests.
5. Convert `dom.ts`, then the pages, then `app.ts` and `menu.ts`. Run `npm run build:ts` and test each page in the
   browser as it's converted.
6. Rename the service worker cache, run every check, write `BUGS.md`.

## Checkpoints

| Checkpoint | After | Done when |
|---|---|---|
| A | Session 1 | `types.ts` describes `Product` and `CartLine`; `money`, `delivery` and `phone` are TypeScript |
| B | Session 2 | All of `src/lib/` is TypeScript and `npm test` passes on the `.ts` files |
| C | Session 4 | `validate.ts` passes its tests; the pages are converted and the site works from `js/` |
| D | One week later | `npm run typecheck`, `npm test` and html-validate pass; `BUGS.md` written |

## Grading rubric (100 points)

| Criterion | Excellent | Points |
|---|---|---|
| Setup and build | Strict config, `src/` → `js/` with no errors, `js/` never hand-edited | 10 |
| Data model | Complete `types.ts`, used everywhere with `import type`, types derived rather than repeated | 15 |
| Pure modules | Typed signatures, unions for sort orders, coupons and governorates, exhaustive `switch` | 15 |
| Validation | `assertProduct` and `parseProducts` pass their tests; `loadProducts` and the saved cart are checked, not cast | 15 |
| Typed DOM code | Checked element lookups, `instanceof` on event targets, typed `el()` and custom event; no `!` or casts | 15 |
| Tests | Milestone 3 tests in TypeScript plus the validation tests; `npm test` and `npm run typecheck` pass | 10 |
| Same site | Every feature works as before, no console errors, service worker updated | 10 |
| No escape hatches and bug report | No `any` or `@ts-ignore`; `BUGS.md` explains what the compiler found | 10 |

## For the instructor

- The reference build passes 18 unit tests on the `.ts` sources and the same 44-step browser test as milestone 3
  (light and dark mode, 375 px and 1280 px).
- The reference conversion found two real milestone 3 bugs in `checkout.js`. With no governorate chosen, the summary
  showed the word "null" (a `null` passed to `replaceChildren`), and the total included the 85 EGP far-delivery fee while
  the delivery row said "Choose a governorate". Typing the governorate as `Governorate | null` and the children as
  `Node | string` exposed both. Ask students whether their own versions have them.
- Common problems: forgetting `rewriteRelativeImportExtensions` (the browser requests `.ts` files and gets 404s);
  editing `js/` instead of `src/`; `field(form, "add", HTMLButtonElement)` when the field is a hidden `<input>`, which
  the checked lookup reports at once.
- Node.js 22.18 or newer is needed to run the tests on `.ts` files (type stripping is on by default from 22.18).
