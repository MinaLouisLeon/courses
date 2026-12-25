# Session 1 code: Node.js and Express

Node.js 22.18 or newer (26 LTS recommended). Node.js runs the `.ts` files directly; there's no build step.

```bash
npm install
npm run dev                  # the ShopLite API (src/) on http://localhost:4000/api/products, restarts on save
npm test                     # every test (the task starters fail until you finish them)
npm run example 02           # run an example: 01 to 06
npm run task tasks/01-hello-api
npm run check                # type-check everything (tsc, no output files)
```

| Folder | Contents |
|---|---|
| `examples/` | 01 a server with `node:http` · 02 the event loop (guess the order) · 03 blocking vs waiting · 04 modules, `fs`, `process`, events · 05 your first Express server · 06 basic routing · `requests.http` to try them |
| `src/` | ShopLite's first API: health, the product list (with `?category=`), one product, JSON 404s; tests in `app.test.ts` |
| `tasks/01-hello-api/` | Routes, a route parameter, a query string, a JSON 404 |
| `tasks/02-catalogue/` | Filters with validation, a 404 with a message, categories with counts |
| `assignments/homework-one/` | The delivery API, built on the shop's own rules (`src/lib/delivery.ts`) |
| `solutions/` | Solutions to the tasks and the homework |

Each task folder has a starter (`app.ts` with TODOs) and its tests (`app.test.ts`). `npm run task <folder>` type-checks
the folder, then runs its tests.
