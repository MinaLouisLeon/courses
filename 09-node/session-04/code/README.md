# Session 4 code: a complete REST API (auth, tests, docs, deployment)

Node.js 22.18 or newer (Node 26 recommended), and MongoDB running locally or on Atlas (see Session 3's README).
Everything is TypeScript that Node runs directly: no build step.

```bash
npm install
cp .env.example .env         # set JWT_SECRET (at least 32 characters)
npm run seed                 # the 6 products and the admin account (admin@shoplite.test / shoplite-admin)
npm run dev                  # http://localhost:4000/api — and the docs at http://localhost:4000/api/docs
npm test                     # Vitest: the API's tests, each file with its own in-memory MongoDB
npm run test:jest            # the same tests with Jest
npm run example 04           # run an example: 01 to 06
npm run task tasks/01-auth   # check a task
```

| Folder | Contents |
|---|---|
| `examples/` | 01 REST status codes and headers · 02 JWTs: sign, read, tamper, expire · 03 argon2 password hashes · 04 the whole sign-in flow against the real app · 05 configuration from the environment · 06 graceful shutdown |
| `src/` | ShopLite's API: `config.ts` (environment, checked at start), `models/` (Product, User, Order, Message), `services/` (passwords, tokens, placing orders), `middleware/auth.ts` (authenticate, requireAuth, requireRole), `routes/` (auth, products, orders, messages), `docs/openapi.yaml`, `app.ts`, `server.ts`, `seed.ts` |
| `test/` | `setup.ts` (in-memory MongoDB), `helpers.ts` (sign in, place an order), tests for auth, products and orders. The same files run in Vitest and in Jest |
| `requests.http` | Every call to try by hand (VS Code REST Client or JetBrains) |
| `render.yaml`, `docs/DEPLOYMENT.md` | Deploying to Render with MongoDB Atlas |

## The API

| | Who | |
|---|---|---|
| `POST /api/auth/register`, `POST /api/auth/login` | anyone | `{ token, user }` (rate-limited) |
| `GET /api/auth/me` | signed in | the current user |
| `GET /api/products`, `/api/products/:id`, `/api/categories` | anyone | |
| `POST`, `PATCH`, `DELETE /api/products…` | admin | |
| `POST /api/orders` | anyone (linked to the user when signed in) | prices and stock come from the database |
| `GET /api/orders/mine` | signed in | |
| `GET /api/orders/:id` | the order's owner or an admin | |
| `GET /api/orders`, `PATCH /api/orders/:id/status` | admin | |
| `POST /api/messages` | anyone | the contact form |

Send the token as `Authorization: Bearer <token>`. Every error is `{ message, fields }`.

## Jest and Vitest

Both run the same test files. Vitest needs nothing extra. Jest needs three things, all set up here:
`babel.config.json` + `babel-jest` to read TypeScript, `test/babel-import-meta.cjs` (Jest runs CommonJS, which has no
`import.meta`), and `node --experimental-vm-modules` because the MongoDB driver loads part of itself with `import()`.

## Tasks

| Task | What to do | Check |
|---|---|---|
| `tasks/01-auth` | Write ShopLite's authentication and authorization middleware, including `requireOwnerOrRole` | `npm run task tasks/01-auth` |
| `tasks/02-api-tests` | Write the tests for a wishlist API. The checker runs them against 6 copies of the code with a planted bug: each must make a test fail | `npm run task tasks/02-api-tests` |

Solutions are in `solutions/`. **Homework four is the course project** (`../../project/`): ShopLite's API, finished
and deployed, with the React app from Course 08 using it.
