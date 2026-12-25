# Homework: document and test your ShopLite's checkout

Bring this session's practice to your own ShopLite (the one from Course 09, now in Docker).

## 1. Write the spec (`docs/requirements/checkout.md`)

Copy `docs/templates/FEATURE-TEMPLATE.md` and specify the checkout that ShopLite **already has**: the cart, the
coupons (WELCOME10, SAVE200, FREESHIP), the delivery fees by governorate and the free-delivery threshold, cash on
delivery's limit, and placing the order. Write the business rules as they are in your code today (read
`src/lib/` and `api/src/lib/`), at least four user stories, one use case ("Place an order") with its exceptions, and
at least twelve acceptance criteria named `CHK-01`, `CHK-02`… with real values. Check it with this session's
`scripts/check-docs.mjs` (copy `scripts/check-docs.mjs` and `scripts/spec.mjs` into your repository's `scripts/`).

Writing down rules that already exist almost always finds questions nobody answered. List them under
"Open questions".

## 2. Trace the tests to the criteria

Add the criterion's ID to the name of each test that checks it (`it("[CHK-04] charges 85 EGP outside Cairo…")`),
and write the tests that are missing. Copy `scripts/trace.mjs`, add `"trace"` and `"docs:check"` scripts, and make
`npm run trace` pass: every criterion has at least one passing test.

## 3. Run it all in CI

Add `.github/workflows/ci.yml` that, on every push and pull request, runs lint, type checking, `docs:check`, the
tests with coverage thresholds (shop and API) and `trace`, and uploads the coverage and traceability reports. Turn
on branch protection so `main` can't receive a red pull request. Open one pull request that breaks a rule on purpose,
take a screenshot of the red check, and close it.

## Hand in

The repository link, the link to a green workflow run, the screenshot of the red one, and two or three sentences:
which open question surprised you most?

The reference is the course's `shoplite/` folder (milestone 9, part 1): `docs/requirements/`, `scripts/trace.mjs`
and `.github/workflows/ci.yml`. Look at it after you've tried.
