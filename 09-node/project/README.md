# Course 09 project (homework four): ShopLite's API, finished, connected and deployed

You finish Course 09 with ShopLite as a real full-stack shop: your React app from Course 08 talking to your own Express
API, with MongoDB behind it, running on the internet.

## What you hand in

1. A link to your repository, with the API in `api/` and the React app around it, as in the reference layout:
   ```text
   shoplite/
     api/            ← the starter, finished (this folder's starter/)
     data/           ← products.json, shared
     src/ …          ← your milestone 6 React app, connected
     render.yaml     ← this folder's render.yaml
   ```
2. Two links: the deployed shop, and the deployed API's `/api/health` answering `{"status":"ok","db":"up"}`.
3. A short `NOTES.md`: anything unfinished, anything you'd do differently, and an admin login for the grader.

## Getting started

1. Copy `starter/` into your ShopLite repository as `api/`, and `render.yaml` to the repository's root.
2. `cd api && npm install && cp .env.example .env`, set `JWT_SECRET`, then `npm run seed` and `npm run dev`.
3. `npm test`: 18 tests pass and 4 fail. The 4 in `test/project.test.ts` are the acceptance tests for part A: make
   them pass without changing them.

The starter is Session 4's API: products, accounts, orders, messages, auth middleware, OpenAPI docs, tests in both
runners. `requests.http` and `/api/docs` show every route.

## Part A: finish the API

**Reviews.** A `Review` model (product id, user, a copy of the user's name, rating 1–5, optional text up to 1,000
characters, timestamps) with a **unique index** on product + user. `GET /api/products/:id/reviews` (anyone, newest
first, 404 for unknown products) and `POST` (signed-in **customers**: 401 for guests, 403 for staff; 409 for a second
review; 400 with `fields.rating` = `"Choose 1 to 5 stars"`). After each review, store the product's
`rating: { average, count }` (average to one decimal) using an **aggregation**, and include it in the product's JSON.

**Changing a password.** `PATCH /api/auth/password` with `{ current, next }`, signed in only: 400 with
`fields.current` = `"That isn't your current password"` when it's wrong, `next` at least 8 characters, 204 on success,
after which only the new password signs in. Rate-limit it like sign-in.

**Admin order filters.** `GET /api/orders` (staff) also accepts `email` (the customer's email on the order, any case),
`from` and `to` (dates; `to` includes that whole day). Invalid values are a 400 naming the field. Build the filter
from the allowed fields only, never from `req.query` directly.

Document all of it in `src/docs/openapi.yaml`, and add your own tests for anything the acceptance tests don't cover.
`npm run test:all` must pass (Vitest and Jest).

## Part B: connect the React app

1. **Use the real API.** `VITE_API_MOCK=false` by default; in `vite.config.ts`, `server.proxy` sends `/api` to
   `http://localhost:4000`. Keep the pretend API (MSW) for the React tests, and teach it the new endpoints so the
   tests don't need MongoDB.
2. **Sign in and register** for real: the API's field errors under the right fields, the password cleared after a
   failure.
3. **The session**: an `auth` slice (token + user) saved to `localStorage`, dropped when the token has expired; RTK
   Query's `prepareHeaders` sends `Authorization: Bearer …`; a 401 to a token you sent signs the user out. Signing
   out clears RTK Query's cache.
4. **Protected routes**: `/account` (signed in: your orders from `GET /api/orders/mine`, change your password, sign
   out) and `/admin` (staff: edit price and stock, change order statuses). Guests go to `/login?next=…` and come back
   afterwards; `next` must be a path on your own site.
5. **Reviews** on the product page: the average, the latest reviews, and a form for signed-in customers.
6. **Private orders**: `/orders/:id` for a guest asks them to sign in.

## Part C: deploy

MongoDB Atlas (free) for the database, and Render (or Railway, Fly.io…) for the API and the static shop.
`api/docs/DEPLOYMENT.md` has every step; `render.yaml` describes both services. Seed once from the platform's shell.

## Rubric (100 points)

| Area | Points | Full marks when |
|---|---|---|
| API features | 25 | The 4 acceptance tests pass; reviews, password change and filters behave as specified, including errors |
| API quality | 15 | Validation with zod at the edge, errors in the `{ message, fields }` shape, no raw `req.query`/`req.body` in queries, rules in services or models, no secrets in the repository |
| Security | 10 | argon2id hashes never sent; same answer for unknown email and wrong password; rate limits; `requireAuth`/`requireRole` on every protected route; ownership checks; CORS limited to the shop |
| API tests and docs | 15 | `npm run test:all` passes; your own tests check bodies and side effects, not only status codes; OpenAPI covers every route and `/api/docs` works |
| React integration | 20 | Sign-in, register, session, protected routes, account, admin and reviews work against the real API; errors shown in the right place; React tests pass in both runners |
| Deployment | 10 | The shop and the API are live; `/api/health` is ok; `trust proxy`, `NODE_ENV=production`, secrets only in the platform |
| Code and notes | 5 | Type-check and lint clean; small commits with clear messages; `NOTES.md` honest and useful |

**Deductions:** a password, hash or secret in the repository or a response (−10); trusting prices or totals from the
browser (−10); an admin route a customer can call (−10).

The reference solution is ShopLite milestone 7 (`shoplite/` in the course materials): hand it out after grading.
