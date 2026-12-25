# Session 2 code: middleware, routing and errors

Node.js 22.18 or newer (26 LTS recommended).

```bash
npm install
npm run dev                  # the ShopLite API on http://localhost:4000 (src/)
npm test                     # every test (the task starters fail until you finish them)
npm run example 01           # run an example: 01 to 06 (requests to try: examples/requests.http)
npm run task tasks/01-middleware
npm run check                # type-check everything
```

Changing products needs the header `X-Api-Key: dev-admin-key` (set `ADMIN_API_KEY` in `.env` to change it).

| Folder | Contents |
|---|---|
| `examples/` | 01 the middleware chain · 02 custom middleware (request id, logger, rate limit, guards) · 03 built-in and popular middleware (json, urlencoded, static, helmet, cors, morgan) · 04 routers (mounting, `router.param`, nested routers, versions) · 05 params and query strings with zod · 06 errors in Express 5 |
| `src/` | ShopLite's API: request ids, logging, helmet, CORS, static files, a products router with filters, sorting, pages and admin-only changes, zod validation, `HttpError`, a JSON 404 and one error handler; tests in `app.test.ts` |
| `tasks/01-middleware/` | A response timer, a JSON-only guard, a maintenance switch |
| `tasks/02-errors/` | `HttpError`, the 404 handler and the error handler |
| `assignments/homework-two/` | Product reviews: a nested router, validation, a rating |
| `solutions/` | Solutions to the tasks and the homework |
