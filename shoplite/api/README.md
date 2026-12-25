# ShopLite API (v1.0.0)

ShopLite's REST API: Node.js, Express 5, MongoDB with Mongoose, accounts with argon2id and JWTs, tested in Vitest and
Jest, documented with OpenAPI. Built in Course 09 (Node.js + Express), Session 4, then finished as the course project.
TypeScript that Node.js runs directly: no build step.

```bash
npm install
cp .env.example .env        # set JWT_SECRET (32+ characters)
npm run seed                # the 6 products (../data/products.json, shared with the React app), the admin, the starter coupons
npm run dev                 # http://localhost:4000/api   ·   docs: http://localhost:4000/api/docs
npm test                    # Vitest       ·   npm run test:jest   ·   npm run test:all (both)
npm run check               # tsc          ·   npm run lint
```

Needs Node.js 22.18+ (26 recommended) and MongoDB (local, or Atlas). The tests start their own in-memory MongoDB.
The seeded admin is `admin@shoplite.test` / `shoplite-admin` unless `.env` says otherwise.

| | |
|---|---|
| `src/` | `config.ts`, `db.ts`, `models/` (Product, User, Order, Message, Review, Coupon), `services/` (passwords, tokens, orders, coupons), `middleware/`, `routes/` (auth, products, reviews, orders, messages, coupons), `docs/openapi.yaml`, `app.ts`, `server.ts`, `seed.ts`; `lib/` holds the same checkout rules as the React app's `src/lib/` |
| `test/` | 35 tests: auth, products, orders, milestone 7's reviews, password change and admin filters, and the capstone's coupons (`coupons.test.ts`, CPN-01 to CPN-12) |
| `requests.http` | Every call, to send from the editor |
| `../render.yaml`, `docs/DEPLOYMENT.md` | Deploying the API and the shop to Render, with MongoDB Atlas |

The React app (one folder up) talks to it through Vite's proxy in development (`/api` → `localhost:4000`).
