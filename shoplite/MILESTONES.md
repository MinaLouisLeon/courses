# ShopLite milestones

One git tag per course. Students build their own ShopLite in parallel; this folder is the reference version.
Earlier milestones are kept as zips in each course's `project/` folder.

| # | Course | Tag | ShopLite gets |
|---|---|---|---|
| 1 | HTML5 Essentials | `m1-html5` | **Done.** Every page as semantic, accessible, valid HTML. Forms post to a training server. Offline catalogue |
| 2 | CSS Essentials | `m2-css` | **Done.** A Sass design system, light/dark themes, mobile-first responsive layouts with Grid and Flexbox, a small-screen menu, motion with reduced-motion support, print styles |
| 3 | JavaScript Fundamentals | `m3-js` | **Done.** A working cart in localStorage, live search, filtering and sorting from JSON, delivery fees, checkout fixes from the UX audit |
| 4 | TypeScript | `m4-ts` | **Done.** The JavaScript rewritten in strict TypeScript: typed models (`Product`, `CartLine`, `Order`), validated data, typed DOM code |
| 5 | Bootstrap | `m5-bootstrap` | **Done.** The UI rebuilt with Bootstrap 5.3 components and a Sass theme |
| 6 | React | `m6-react` | **Done.** A React SPA: routing, Redux Toolkit, RTK Query, a pretend API, tests in Vitest and Jest |
| 7 | Node.js + Express | `m7-api` | **Done.** A REST API (`api/`) with MongoDB, argon2id passwords and JWTs, reviews, OpenAPI docs, tests in Vitest and Jest; the shop gets accounts, order history and a working admin panel |
| 8 | Docker | `m8-docker` | **Done.** The full stack in Docker Compose: multi-stage images for the API and the shop (nginx), a private database network, a volume, health checks, seed and test services, a watch-mode dev override |
| 9 | Code style, testing, Git | `m9-quality` | **Done (Courses 10, 12, 13).** Requirements for the cart and checkout with every acceptance criterion traced to tests, coverage thresholds, CI on GitHub and GitLab, and the team workflow: contribution guide, pull request and issue templates, Conventional Commits checked in CI, a changelog |
| 10 | Capstone | `v1.0.0` | **Reference build done (Course 14).** Coupons the admin manages, from spec to release, as the worked example of a capstone feature. Students extend their own ShopLite from the capstone menu and present it |

## Milestone 1 checklist (HTML5)

- [x] Semantic structure, one `h1` per page, skip link, `aria-current`
- [x] Responsive images, tables, forms with validation and `autocomplete`, captioned video, SVG sprite, map
- [x] Service worker + manifest; no validator errors

## Milestone 2 checklist (CSS)

- [x] Sass partials with `@use`/`@forward`; tokens output as custom properties; cascade layers
- [x] Light and dark themes from `prefers-color-scheme`, 4.5:1 contrast in both
- [x] Mobile first: works from 320 px to wide screens with no sideways scrolling; breakpoints in `rem`
- [x] Header collapses behind an accessible Menu button on small screens (works without JavaScript)
- [x] Product grid with `auto-fit`; product card with a container query; stretched-link cards with hover/focus effects
- [x] Forms laid out with Grid, visible focus everywhere, 44 px touch targets
- [x] Transitions respect `prefers-reduced-motion`; `forced-colors` and print styles
- [x] Compressed CSS build

## Milestone 3 checklist (JavaScript)

- [x] ES modules: pure logic in `js/lib/` (unit tested with `node --test`), one script per page in `js/pages/`, `js/app.js` on every page
- [x] Cart saved in `localStorage` (defensive loading), count in the header on every page and across tabs (`storage` event)
- [x] Add to cart on product pages with a status message; at most 5 of each product
- [x] Products loaded with `fetch` from `data/products.json`: live search, category, sort, "in stock only", kept in the address bar; works without JavaScript
- [x] Cart page: change quantities, remove with Undo, focus kept for keyboard users, empty state
- [x] Delivery fee and days by governorate on the product, cart and checkout pages
- [x] Checkout (UX audit fixes): all 27 governorates, phone numbers with spaces or +20, optional email, order summary, coupons, cash on delivery up to 5,000 EGP; the cart empties after the order
- [x] Delivery policy updated across the site: 60 EGP to Cairo, Alexandria and Giza (1–2 days), 85 EGP elsewhere (3–5 days), free from 1,000 EGP
- [x] Service worker cache `shoplite-m3-v1` includes the scripts and the catalogue
- [x] Fixed from milestone 2: text typed in the header search box was white on white in the light theme; the cart table stacks on small screens

## Milestone 4 checklist (TypeScript)

- [x] Sources in `src/` (strict TypeScript, plus `noUncheckedIndexedAccess`, `erasableSyntaxOnly`), compiled by `tsc` to `js/`, which the pages load unchanged
- [x] `src/lib/types.ts`: `Product`, `CartLine`, `CartRow`, `ProductFilters`, `SortOrder`, `CouponCode`, `CheckoutSummary`, `PaymentMethod`, `OrderStatus`, `Order`
- [x] `Governorate` is a union of the 27 names (`as const`); values from forms and `localStorage` are checked with `isGovernorate`
- [x] `data/products.json` is validated (`src/lib/validate.ts`): bad entries are skipped and reported, not trusted
- [x] Typed DOM code: `byId`, `query` and `field` check each element's type and fail loudly; `el()` returns the right element type; the `cart:change` event is typed
- [x] Tests run on the `.ts` sources (`node --test`), and are type-checked (`npm run typecheck`)
- [x] Service worker cache `shoplite-m4-v1`
- [x] Fixed from milestone 3 (both found by the compiler): the checkout summary printed the word "null" when no governorate was chosen; and its total included an 85 EGP delivery fee while the delivery row said "Choose a governorate"

## Milestone 5 checklist (Bootstrap)

- [x] Bootstrap 5.3 installed with npm and compiled from Sass with ShopLite's theme (`@use "bootstrap/scss/bootstrap" with (...)`): orange primary with dark text (`$min-contrast-ratio: 4.5`), accessible link colours, dark-mode colours, teal focus ring, radii and fonts
- [x] Milestone 2's hand-written design system removed; `scss/_shoplite.scss` keeps only what Bootstrap lacks (card hover and focus ring, logo on the dark navbar, reduced motion, forced colours, print)
- [x] Bootstrap's JavaScript bundle copied to `vendor/bootstrap/` by an npm script (no `node_modules` needed at run time)
- [x] Navbar with collapse below `lg`, a Theme dropdown (Light, Dark, Auto; saved, applied in the `<head>` with no flash) and the cart count; `src/menu.ts` deleted
- [x] Every page rebuilt with Bootstrap: cards and grids, breadcrumbs, offcanvas filters below `lg`, product pages with a sticky buy box, a delivery modal, a specs and FAQ accordion and a toast for Add to cart; cart and checkout with responsive forms and Bootstrap validation; centred sign-in and register cards; responsive tables and embeds
- [x] TypeScript updated to Bootstrap's class names (cards, badges, alerts, form controls, list groups); new `src/lib/theme.ts` with tests; `window.bootstrap` typed in `src/types/bootstrap.d.ts`
- [x] Inline SVG icon sprite with icons from Bootstrap Icons
- [x] Checked at 320, 375, 768 and 1280 px with no sideways scrolling; no html-validate errors; service worker cache `shoplite-m5-v1`


## Milestone 6 checklist (React)

- [x] Vite + React 19 + TypeScript (strict, `noUncheckedIndexedAccess`, `erasableSyntaxOnly`); the 18 HTML pages become one app; milestone 5 kept as `07-bootstrap/project/reference-m5-bootstrap.zip`
- [x] `src/lib/` reused unchanged (milestones 3–5's rules); its tests ported from `node --test` to `describe`/`it`/`expect`
- [x] React Router (data router): 13 routes, `NavLink` for the current page, filters in the address, `orders/:id`, a 404 page, an error page, checkout loaded lazily (its own chunk), scroll restoration, focus moved to `<main>` after each navigation
- [x] Redux Toolkit: `cart`, `wishlist` and `ui` slices built on the pure functions, memoized selectors (`createSelector`), a listener middleware that saves to `localStorage`, other tabs followed through the `storage` event
- [x] RTK Query: products (validated with `parseProducts`), one product, place order (invalidates the products it touched, puts the order in the cache), get order, send a message; prefetch on card hover and focus
- [x] A pretend API with Mock Service Worker, in the browser and in tests: the same endpoints as milestone 7, with server-side checks (stock, cash-on-delivery limit, field errors)
- [x] Bootstrap's JavaScript replaced by React state: navbar collapse, Theme menu, offcanvas filters, toasts, accordion; the modal is a native `<dialog>`
- [x] New: a wishlist ("Saved for later"); the contact form sends JSON; the cart's quantity is a select (no half-typed values)
- [x] 77 tests (unit, slice, API and whole-app with React Testing Library), passing in Vitest and in Jest from the same files; typecheck and oxlint clean
- [x] Checked in Chrome: a 23-step flow (filters from the address, the drawer, add to cart, toast, dialog, cart with Undo across a reload, checkout errors and focus, the order, dark mode after a reload, 404s) and no sideways scrolling on 12 pages at 320, 375, 768 and 1280 px
- [x] Removed: the service worker and offline page (it would clash with MSW's worker; it comes back with the production build later), `server.js` (forms now use the API), the `vendor/` copy of Bootstrap's JavaScript
- [x] Fixed from milestone 5: checkout no longer lets a half-typed number box hold an invalid quantity; the order total is worked out by the server, not trusted from the browser

## Milestone 7 checklist (Node.js + Express)

- [x] `api/`: Express 5 + TypeScript run directly by Node.js (no build), configuration from the environment checked with zod at start-up; milestone 6 kept as `08-react/project/reference-m6-react.zip`
- [x] MongoDB with Mongoose: products (seeded from the shared `data/products.json`), users, orders (numbered `SL-1001`… from a counter), reviews, contact messages
- [x] Orders placed safely: prices and totals from the database with the same `lib/` rules as the shop, stock taken atomically and given back if a later line fails, 409 when it ran out
- [x] Accounts: argon2id password hashes, JWTs signed with jose (2 hours), the same message and work for unknown emails and wrong passwords, rate-limited sign-in, password change that needs the current one
- [x] Authorization: `authenticate`, `requireAuth`, `requireRole("admin")`; an order is visible only to its owner or staff (404 for anyone else)
- [x] Reviews: one per customer per product (unique index), the product's average kept by an aggregation
- [x] Store admin API: product edits, order list with status, email and date filters and `X-Total-Count`, status changes
- [x] OpenAPI 3.1 at `/api/docs` (Swagger UI) and `/api/openapi.json`; `requests.http`; health check with the database; graceful shutdown; helmet, CORS, body limit
- [x] 22 API tests with supertest and an in-memory MongoDB, passing in Vitest and in Jest from the same files; `tsc` and oxlint clean
- [x] The shop: real sign-in and registration with the API's field errors, the session in an `auth` slice saved to `localStorage` (expired tokens dropped, other tabs followed), `Authorization` on every request, sign-out on a 401 and a cleared cache on sign-out
- [x] Protected routes: `/account` (your orders, a new password, sign out) and `/admin` (prices, stock, order statuses) with `RequireAuth`; guests return to the page they wanted after signing in (`?next=`, local paths only)
- [x] Reviews on product pages; private orders ask guests to sign in
- [x] Vite's proxy sends `/api` to port 4000 in development; `VITE_API_MOCK=true` brings back the pretend API, which now answers like `api/` (accounts, admin, reviews) for the shop's tests
- [x] 92 shop tests in Vitest and in Jest; typecheck and oxlint clean
- [x] Checked in Chrome against the real API and MongoDB: a 21-step flow (sign-in redirect, register, order, reload as owner, account history, review, staff-only admin, sign-out, private order, wrong password, admin stock and status changes confirmed by the API) and no sideways scrolling at 320, 375 and 768 px
- [x] `render.yaml` deploys the API and the shop together; `api/docs/DEPLOYMENT.md`

## Milestone 8 checklist (Docker)

- [x] Milestone 7 kept as `09-node/project/reference-m7-api.zip`
- [x] `api/Dockerfile`: pinned `node:26-alpine`, `npm ci --omit=dev` with a BuildKit cache mount, a separate `test` stage with every dependency, `USER node`, exec-form `CMD`, a `HEALTHCHECK` on `/api/health`, OCI labels; built from ShopLite's root so the seed finds `data/products.json`, with its own `api/Dockerfile.dockerignore` (no `.env`, tests or the shop's code in the image)
- [x] `api/package-lock.json` added, for `npm ci`
- [x] `Dockerfile` for the shop: `npm ci` once, then `dev` (Vite on 0.0.0.0) or `build` (type-check and build, `VITE_API_URL` as a build argument) → `runtime` on `nginx:1.30-alpine`
- [x] `nginx/default.conf`: the SPA fallback for deep links, `/api/` forwarded to the `api` service with `X-Forwarded-*`, a year's `immutable` cache for `/assets/`, `no-cache` for the pages, gzip
- [x] `compose.yaml`: `mongo:9.0` with the `mongo-data` volume and a health check; `api` waits for a healthy database and `web` for a healthy API; only `web` publishes a port; `backend` is an internal network the outside can't reach; `restart: unless-stopped`
- [x] Secrets from `api/.env` (`env_file`), never in `compose.yaml` or an image; `environment:` replaces what's different in Docker (`mongodb://mongo:27017`, `TRUST_PROXY=1`, `NODE_ENV=production`)
- [x] `seed` (profile `tools`) and `api-test` (profile `test`); `test/setup.ts` uses `TEST_MONGODB_URI` when it's set (a database per test file, dropped afterwards), the in-memory MongoDB otherwise
- [x] `compose.dev.yaml`: the Vite dev server on 5173 and the API on 4000, `develop.watch` (sync + restart for the API's `src/`, sync for the shop's `src/`, rebuild when a `package.json` changes); `vite.config.ts` takes the proxy target from `API_PROXY_TARGET`
- [x] Checked: images build; the stack comes up healthy; seed gives 6 products and the admin; the page, a deep link and `/api/health` answer through nginx; register and an order (SL-1001) work; the data survives `down` and `up`; the 22 API tests pass in the `api-test` container; the API runs as uid 1000; watch syncs a saved file into the container

## Milestone 9 checklist, part 1 (Functional documentation and unit testing)

- [x] `docs/requirements/checkout.md`: the cart and checkout written down from the code and earlier decisions: 8 business rules, 5 user stories, use case UC-1 "Place an order" (main flow, alternatives, exceptions), 15 acceptance criteria CHK-01 to CHK-15 with real values, NFRs, glossary and three open questions the code had answered without anyone deciding
- [x] `src/lib/checkout.acceptance.test.ts`: one or more tests per criterion, named with its ID, in Vitest and Jest; existing tests tagged (`[CHK-13]` in the checkout validation, `[CHK-11]`, `[CHK-14]`, `[CHK-15]` in the API's order tests)
- [x] New API test: an order whose second line has sold out takes nothing from the first (CHK-14)
- [x] `scripts/check-docs.mjs` (`npm run docs:check`) and `scripts/trace.mjs` (`npm run trace`: runs the shop's and the API's tests, fails if a criterion has no passing test, writes `reports/traceability.md`), from the testing course
- [x] Coverage thresholds: the shop 85/80/85/90 % (statements, branches, functions, lines), the API 75/60/65/80 %; `api` gets `@vitest/coverage-v8` and a `coverage` script
- [x] `.github/workflows/ci.yml`: shop (lint, types, spec, coverage, Jest), API (lint, types, coverage, Jest, MongoDB binary cached), trace after both, and the Docker images still build; reports kept as artifacts; `npm run ci` runs the shop's part locally

## Milestone 9 checklist, part 2 (Git and GitHub, GitLab)

- [x] `CONTRIBUTING.md`: set-up, GitHub flow (issue → branch → small commits → pull request → review → rebase and merge → delete the branch), rebasing with `--force-with-lease`, Conventional Commits with types and examples, releases with annotated tags and semantic versions
- [x] `.github/pull_request_template.md` (what, why, `Closes #`, acceptance criteria, testing, checklist) and issue forms: `bug_report.yml` (steps, criterion, where) and `feature_request.yml` (user story, rules, Given/When/Then, open questions); blank issues off
- [x] `.github/CODEOWNERS` (placeholders to replace) and `.gitattributes` (LF in the repository, CRLF for Windows scripts, binaries marked)
- [x] `scripts/check-commits.mjs`: every commit in a range follows Conventional Commits (type, lower-case imperative summary, 72 characters, no full stop, `!` needs a `BREAKING CHANGE:` footer; reverts and merges allowed); a `commits` job runs it on every pull request
- [x] `.gitlab-ci.yml`: the same checks on GitLab (commits on merge requests, shop, API with the MongoDB binary cached, trace, Docker build with docker-in-docker); coverage shown in merge requests; GitLab's merge request and issue templates in `.gitlab/`
- [x] Fixed: CI's Docker job creates `api/.env` from the example before `docker compose build`
- [x] `CHANGELOG.md`: every milestone, newest first; releases from here on as semantic-version tags and GitHub releases

## Milestone 10 checklist (capstone reference build)

- [x] `docs/requirements/coupons.md`: 7 business rules, 3 user stories, a use case, acceptance criteria CPN-01 to CPN-12, two NFRs; answers part of `checkout.md`'s open question about limiting WELCOME10
- [x] API: `Coupon` model (value checked against the kind), `services/coupons.ts` (lookup, atomic redeem, release on failure), `routes/coupons.ts` (public lookup with a rate limit; admin list, create, change, delete), seeded starter coupons, OpenAPI; 12 new tests including two orders racing for the last use
- [x] Shop: Apply (and Enter) at checkout with the API's messages and a "spend more" hint; Store admin → Coupons (`src/features/admin/`); RTK Query endpoints with a `Coupon` tag; the pretend API answers like the real one
- [x] Every criterion traced: `npm run trace` reports 27 of 27 (checkout and coupons); `npm run ci` green; coverage thresholds kept
- [x] Released as `v1.0.0`: versions bumped, `CHANGELOG.md` entry with the breaking change named
