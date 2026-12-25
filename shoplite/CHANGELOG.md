# Changelog

Newest first. Each milestone is tagged (`git tag -a m9-quality -m "…"`); from here on, releases are tagged with
semantic versions (`v1.0.0`) and published as GitHub releases. Format: [Keep a Changelog](https://keepachangelog.com).

## v1.0.0: capstone reference build (Course 14)

The worked example for the capstone: one feature from the capstone menu ("coupons the admin manages") taken from spec
to release. Specified in `docs/requirements/coupons.md` (CPN-01 to CPN-12), every criterion traced to passing tests.

### Added
- Coupons in the database (`api/src/models/Coupon.ts`): percent, fixed or free delivery, with a minimum order, an end
  date, a number of uses and an on/off switch. The three starter coupons are seeded when there are none.
- `/api/coupons`: a rate-limited lookup for checkout (`GET /api/coupons/:code`: 404 unknown or inactive, 410 expired or
  used up), and list, create, change and delete for admins; documented in OpenAPI.
- Store admin → Coupons: create a coupon, see its uses, switch it off, delete it if it was never used.
- Checkout: an Apply button (or Enter) asks the API about the code; the field says why a code doesn't work, and below
  a coupon's minimum how much more to spend.
- `npm run trace` and `npm run docs:check` cover both specs; one traceability report with a section per spec.

### Changed
- **Breaking (API):** an unknown coupon on `POST /api/orders` is now a 400 from the coupon check, after the form's
  checks, instead of a validation error with the others. The order takes one use of the coupon atomically: when one
  use is left and two orders arrive together, exactly one gets it.
- The checkout sends an order only with a coupon the API has accepted (`checkout.md` CHK-07 updated).
- Coupon arithmetic (`src/lib/checkout.ts`, copied in `api/src/lib/`) works on a coupon's rules instead of three codes
  written into the code; `CouponCode` is replaced by `Coupon` and `CouponKind`.

## m9-quality: code style, testing and Git (Courses 10, 12 and 13)

### Added
- The cart and checkout specified in `docs/requirements/checkout.md` (CHK-01 to CHK-15), every criterion traced to
  passing tests (`npm run trace`), coverage thresholds, and CI on GitHub (`.github/workflows/ci.yml`) and GitLab
  (`.gitlab-ci.yml`).
- The team workflow: `CONTRIBUTING.md` (GitHub flow, Conventional Commits, rebase and merge), pull request and issue
  templates, `CODEOWNERS`, `.gitattributes`, and a commit-message check on every pull request
  (`scripts/check-commits.mjs`).
- An API test proving that an order whose second line has sold out takes nothing from the first.

### Fixed
- The CI's Docker job now creates `api/.env` from the example before `docker compose build`.

## m8-docker: Docker (Course 11)
### Added
- The full stack in Docker Compose: multi-stage images for the API and the shop (nginx), a private database network,
  a volume, health checks, seed and test services, a watch-mode development override.

## m7-api: Node.js and Express (Course 09)
### Added
- A REST API (`api/`) with MongoDB, argon2id passwords and JWTs, reviews, OpenAPI docs, tests in Vitest and Jest.
- Accounts, order history and a working admin panel in the shop.

## m6-react: React (Course 08)
### Changed
- The shop is a React single-page app: routing, Redux Toolkit, RTK Query, a pretend API, tests in Vitest and Jest.

## m5-bootstrap: Bootstrap (Course 07)
### Changed
- The interface rebuilt with Bootstrap 5.3 components and a Sass theme.

## m4-ts: TypeScript (Course 06)
### Changed
- The JavaScript rewritten in strict TypeScript: typed models, validated data, typed DOM code.

## m3-js: JavaScript (Course 05)
### Added
- A working cart in localStorage, live search, filtering and sorting, delivery fees, the UX audit's checkout fixes.

## m2-css: CSS (Course 03)
### Added
- A Sass design system, light and dark themes, mobile-first layouts, a small-screen menu, motion, print styles.

## m1-html5: HTML5 (Course 02)
### Added
- Every page as semantic, accessible, valid HTML; forms; an offline catalogue.
