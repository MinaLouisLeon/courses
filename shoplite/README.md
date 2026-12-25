# ShopLite

The running project of the React Track: a small tech-accessories store, built up course by course until it's a full-stack
React app with an API, a database, auth and an admin panel.

**Current version: v1.0.0, the capstone reference build (Course 14): coupons the admin manages, specified in `docs/requirements/coupons.md` and traced to tests, as the worked example of a capstone feature.** Milestone 9 added requirements traced to tests, CI on GitHub and GitLab, and the team workflow in `CONTRIBUTING.md`. Milestone 8 put the whole stack (MongoDB, the API and the shop behind nginx) in Docker Compose. Changes by milestone: `CHANGELOG.md`.
Milestone 7, the API without Docker, is kept as `09-node/project/reference-m7-api.zip`.

### With Docker (one command, nothing else to install)

```bash
cp api/.env.example api/.env               # once: JWT_SECRET and the admin account (skip if you have api/.env)
docker compose up -d --build --wait        # MongoDB, the API and the shop: http://localhost:8080
docker compose run --rm seed               # once: the products and the admin (admin@shoplite.test / shoplite-admin)
docker compose --profile test run --rm api-test   # the API's tests against the stack's MongoDB
docker compose down                        # stop (the data stays in the mongo-data volume; add -v to delete it)
```

Development in containers, with every save synced in:
`docker compose -f compose.yaml -f compose.dev.yaml up --build --watch` (the shop on http://localhost:5173 with Vite,
the API on http://localhost:4000/api/docs).

```text
browser ──8080──▶ web (nginx: the built shop, /api/ forwarded) ──frontend──▶ api ──backend (internal)──▶ mongo
```

| File | What it is |
|---|---|
| `compose.yaml` | The production-like stack: `mongo` (volume, health check, no published port), `api`, `web` on `WEB_PORT` (8080); `seed` (profile `tools`) and `api-test` (profile `test`) |
| `compose.dev.yaml` | The override for development: the Vite dev server, the API on port 4000, `develop.watch` |
| `api/Dockerfile` | Stages `deps` → `test` / `runtime`; built from this folder because the seed reads `data/products.json`; `api/Dockerfile.dockerignore` |
| `Dockerfile` | The shop: `deps` → `dev` / `build` → `runtime` (nginx 1.30); `nginx/default.conf`; `.dockerignore` |

### Without Docker

Two terminals, Node.js 22.18 or newer, and MongoDB running locally (or a free Atlas cluster: see `api/README.md`):

```bash
# 1. the API
cd api
npm install
cp .env.example .env         # set JWT_SECRET (32+ characters)
npm run seed                 # the products and the admin (admin@shoplite.test / shoplite-admin)
npm run dev                  # http://localhost:4000/api  ·  docs at http://localhost:4000/api/docs

# 2. the shop
npm install
npm run dev                  # http://localhost:5173  (Vite sends /api to port 4000)
```

| | The shop (this folder) | The API (`api/`) |
|---|---|---|
| Tests | `npm test` (Vitest) · `npm run test:jest` · 112 tests | `npm test` (Vitest) · `npm run test:jest` · 23 tests |
| Checks | `npm run typecheck` · `npm run lint` | `npm run check` · `npm run lint` |
| Production | `npm run build` → `dist/` | `npm start` |

No MongoDB at hand? `VITE_API_MOCK=true npm run dev` runs the shop on the pretend API (`src/mocks/`) instead.

## How it's built

| Folder | Contents |
|---|---|
| `api/` | The REST API (Course 09): `config.ts`, Mongoose models (Product, User, Order, Review, Message, Coupon), services (passwords with argon2id, JWTs with jose, placing orders, coupons), middleware (auth, validation, errors), routes, OpenAPI docs, tests. See `api/README.md` |
| `data/products.json` | The catalogue: seeded into MongoDB by the API, and used by the pretend API in the shop's tests |
| `src/lib/` | Milestones 3–5's pure rules: cart, delivery, phone numbers, coupons and checkout summary, product queries, validation, colour mode, storage. The API has a copy of the checkout rules in `api/src/lib/`, so both sides work out the same totals |
| `src/app/` | `store.ts` (the Redux store; saves the cart, wishlist and session; syncs tabs), `api.ts` (RTK Query: every request, with the token), `routes.tsx`, `RootLayout.tsx`, `ErrorPage.tsx`, `hooks.ts`, `env.ts` |
| `src/features/` | One folder per feature: `auth` (session slice, `RequireAuth`), `account`, `admin` (coupons), `products`, `reviews`, `cart`, `wishlist`, `checkout`, `orders`, `theme`, `ui` |
| `src/components/` | Shared pieces: `Navbar`, `Footer`, `Icon`, `ProductImage`, `Price`, `Modal`, `Accordion`, `Breadcrumb`, `Status` |
| `src/pages/` | Home, about, contact, sign in/register, store admin, 404 |
| `src/mocks/` | The pretend API (Mock Service Worker): the same answers as `api/`, for the shop's tests and `VITE_API_MOCK=true` |
| `scss/`, `public/`, `test/` | Bootstrap theme; images and `mockServiceWorker.js`; test setup and `renderApp()` |
| `render.yaml` | Deploys both: the API as a Node.js service and the shop as a static site (`api/docs/DEPLOYMENT.md`) |

### Accounts

Signing in or registering returns a JWT from the API. The `auth` slice keeps it with the user, saves it in
`localStorage` (dropped when it expires) and follows sign-ins and sign-outs in other tabs. RTK Query's `prepareHeaders`
sends it as `Authorization: Bearer …` with every request; if the API answers 401 to it, the shop signs out. Signing out
also clears RTK Query's cache, so no private data stays in memory.

`RequireAuth` protects `/account` (any signed-in user) and `/admin` (staff): guests go to `/login?next=…` and come
back after signing in. It only shapes the screens: the API checks every request itself.

### State: what lives where

| State | Where | Why |
|---|---|---|
| Products, orders, reviews | RTK Query (`shopApi`) | Server data: cached, shared, refetched; changes invalidate what they touched |
| The session (token, user) | `auth` slice, saved to `localStorage` | Every request needs it; survives reloads |
| Cart and wishlist | Redux slices, saved to `localStorage` by a listener | Used on many pages; survive reloads; same in every tab |
| Toasts | `ui` slice | Any feature can show one |
| Filters | The address (`?q=…&category=…`) | Shareable, bookmarkable, Back works |
| Form fields, open menus, the drawer | Component state | Only one component cares |
| Colour mode | `useColorMode` + `localStorage` | Also read by a script in `index.html` before React starts |

### Tests in Vitest and in Jest

Both projects write their tests once and run them in both runners (`describe`, `it`, `expect` as globals). The shop's
tests use the pretend API, so they need no server; the API's tests start an in-memory MongoDB per file.

## Requirements, tests and CI

`docs/requirements/checkout.md` is the cart and checkout's spec: business rules, user stories, a use case and
acceptance criteria CHK-01 to CHK-15. `docs/requirements/coupons.md` specifies the capstone feature, coupons the admin
manages (CPN-01 to CPN-12). Every criterion has at least one test named with its ID.

```bash
npm run docs:check       # both specs are complete and testable
npm run trace            # runs the shop's and the API's tests; every criterion has a passing test → reports/traceability.md
npm run ci               # lint, types, spec, coverage (with thresholds) and Jest for the shop
```

`.github/workflows/ci.yml` runs all of it, plus the API's checks, the commit-message check and the Docker build, on every push and pull request; `.gitlab-ci.yml` does the same on GitLab. How to contribute (branches, Conventional Commits, pull requests, releases): `CONTRIBUTING.md`.

## Deploying

`render.yaml` describes both services for Render (New → Blueprint): the API from `api/` with a health check, and the
shop as a static site whose every address serves `index.html`. Build the shop with `VITE_API_URL` set to the API's
address plus `/api`, and put the shop's address in the API's `CORS_ORIGINS`. Step by step: `api/docs/DEPLOYMENT.md`.

With Docker instead: push the two images to a registry (GitHub Container Registry in the Docker course's homework) and
run `compose.yaml` on any server with Docker, with `api/.env` holding a real `JWT_SECRET` and a real admin password.
