# Worked example: coupons the admin manages (ShopLite v1.0.0)

The course's ShopLite took one feature through the four capstone milestones. Everything below is in `shoplite/`;
read the files next to this page. Your feature will be different; the steps and the standard are the same.

## Where it started

Three coupons were written into the code twice (`src/lib/checkout.ts` and its copy in `api/src/lib/`) and once more
in the pretend API. Changing a promotion meant a developer, a pull request and a deployment. The checkout spec even
had an open question about it: *"Should WELCOME10 be limited to a customer's first order?"*

## C1: proposal and spec

`docs/requirements/coupons.md`: 7 business rules, 3 user stories (two for the admin, one for the shopper), a use
case covering the admin and the shopper, 12 acceptance criteria (CPN-01 to CPN-12), 2 NFRs.

What to notice:

- **Scope says no.** A limit per customer, combined coupons and category coupons are out of scope, in writing. The
  per-customer limit stays as an open question: it needs customers to be signed in to use coupons, a bigger change.
- **Rules carry numbers.** "1 to 90%", "3 to 20 letters and digits", "30 lookups per 15 minutes", "never more than
  the subtotal".
- **Rules decide behaviour nobody asked about.** BR-4: an inactive coupon answers exactly like an unknown one, so
  switching a coupon off doesn't tell people it ever existed. BR-6: a used coupon can't be deleted, because past
  orders refer to it.
- **Old behaviour is a criterion.** CPN-03 says the three starter coupons give the same results as before. The
  checkout spec's BR-3 and CHK-07 were updated to point at the new spec instead of being left out of date.

`npm run docs:check` passes for both specs.

## C2: the API

| File | What it does |
|---|---|
| `api/src/models/Coupon.ts` | The schema: the code (unique, upper case), the kind, a value checked *against the kind*, minimum, active, end date, maximum and number of uses; `usable(code, now)` is the one filter for "can be used now" |
| `api/src/services/coupons.ts` | `lookUp` (404 or 410 with the right message), `forOrder` (the same as a 400 on the coupon field), `redeem` (takes a use atomically), `release` (gives it back) |
| `api/src/routes/coupons.ts` | The public lookup with its own rate limit; list, create, change and delete for admins |
| `api/src/schemas.ts` | The shapes: `couponInput`, `couponPatch` (`.strict()`: the code and the usage count can't be sent), a date-only end date meaning the end of that day |
| `api/src/services/orders.ts` | The order takes the stock, then one use of the coupon; if either fails, both are given back |
| `api/src/seed.ts` | Seeds the starter coupons only into an empty collection, so re-seeding never resets the admin's work |
| `api/src/docs/openapi.yaml` | The new routes, schemas and answers |
| `api/test/coupons.test.ts` | 12 tests, named with the criteria |

**The decision worth presenting: the last use.** A coupon with one use left and two orders arriving together. Reading
`uses`, comparing it with `maxUses` and then writing `uses + 1` lets both orders through. The fix is the same idea as
the stock in Course 09: one `findOneAndUpdate` whose filter says "still usable" and whose update is `$inc: { uses: 1 }`.
MongoDB applies it to one order at a time, so the second finds nothing to update. The test (CPN-09) sends both orders
with `Promise.all` and checks that exactly one is placed and the other's stock is untouched.

**The order of operations.** The coupon is looked up before the stock is taken (to work out the total and the
cash-on-delivery limit), but redeemed after the stock is taken, so a sold-out order never uses up a coupon. A test
covers that too ("gives the use back when the order fails").

At the end of C2, `npm run trace` showed the API's criteria green and the shop's still red: expected.

## C3: the shop

| File | What it does |
|---|---|
| `src/lib/checkout.ts` | The arithmetic on a coupon's rules (`couponDiscount`, `checkoutSummary`, `describeCoupon`), the same in both projects; the three codes became `STARTER_COUPONS` data |
| `src/app/api.ts` | `getCoupon` (never cached: the answer can change), the admin's list, create, update and delete, with a `Coupon` tag |
| `src/features/checkout/CheckoutPage.tsx`, `validation.ts` | Apply (button or Enter); the API's message on the field; the hint "Add 300 EGP more to use it"; an order is sent only with an applied coupon |
| `src/features/admin/CouponsAdmin.tsx` | Store admin → Coupons: a form with a message per field from the API, the table with uses, on/off switches and Delete |
| `src/mocks/handlers.ts`, `db.ts` | The pretend API answers the coupon routes with the same rules and messages |
| `src/features/checkout/coupon.test.tsx`, `src/features/admin/CouponsAdmin.test.tsx` | 15 tests, named with the criteria |

**A decision: Apply, not a lookup as you type.** The checkout's NFR-1 says the summary updates as the shopper types,
without a request. Looking the code up on every key would break that, hit the rate limit and help someone guessing
codes. So the code is looked up once, on Apply; everything else still updates as you type.

## The bugs it found

These are the kind of stories the presentation asks for.

1. **The page scrolled sideways at 320 px.** The table sat inside a scrolling box, yet the whole admin page was 13 px
   too wide. A script listed the elements wider than the screen: the visually hidden "Delete" column header is
   absolutely positioned, and the scrolling box wasn't a positioning context, so the hidden text escaped it.
   `position-relative` on the box fixed it. Found by checking the requirements checklist, not by a test.
2. **A coupon ending "30 April" stopped working on the morning of the 30th.** A date picker sends `2027-04-30`, which
   JavaScript reads as midnight at the start of that day. Both APIs now read a date-only value as the end of that day,
   and CPN-01's test checks `2027-04-30T23:59:59.999Z`.
3. **A test passed alone and failed in the full run.** The admin's "Already used" message was checked with
   `findByLabelText`, which returns at once because the field already exists, before the API had answered. Fixed with
   `waitFor` around the assertion.
4. **An old test asserted the old behaviour.** "Names the form's fields" expected `coupon` among the validation errors.
   With coupons in the database, the coupon is checked after the form, so the test was changed on purpose and the
   change is named in the CHANGELOG as breaking for the API.

## C4: release

- `npm run ci` green (129 tests in Vitest and the same in Jest, coverage thresholds unchanged); the API's 35 tests in
  both runners; `npm run trace`: **27 of 27 criteria** across `checkout.md` and `coupons.md`.
- `CHANGELOG.md`: a `v1.0.0` section in the users' words, with the breaking API change named.
- Versions bumped in both `package.json` files; `MILESTONES.md` and the READMEs updated; `requests.http` has the new
  calls.

The commits a student would make for this, in Conventional Commits:

```text
docs(requirements): specify coupons the admin manages (CPN-01 to CPN-12)
feat(api): add the Coupon model and seed the starter coupons
feat(api): look up coupons and redeem them atomically with orders
feat(api): let admins list, create, change and delete coupons
docs(api): describe the coupon routes in OpenAPI
test(api): cover CPN-01 to CPN-12, including the race for the last use
refactor(checkout)!: work out discounts from a coupon's rules

BREAKING CHANGE: an unknown coupon on POST /api/orders is checked after the form, as a 400 on the coupon field
feat(checkout): apply a coupon with the API and explain why it can't be used
feat(admin): manage coupons in Store admin
test(shop): cover coupons at checkout and in the admin
fix(admin): keep the coupon table's hidden header inside its scroll box
fix(api): treat a date-only end date as the end of that day
chore(release): v1.0.0
```
