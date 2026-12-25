# Session 3 code: React Router

One Vite + React + TypeScript project with React Router 8 and Vitest. From this session on, the course is in
TypeScript. Install once:

```bash
cd code
npm install
npm run dev                          # the example shop at http://localhost:5173 (data mode at /data)
npm run check                        # type-check the examples
npm run task tasks/01-routes         # check one task: tsc on that folder, then its tests
npm run build                        # see code splitting: the admin pages become separate files in dist/assets
```

| Folder | What's inside |
|---|---|
| `examples/declarative/` | A small ShopLite in declarative mode: a layout route, `NavLink`, nested account routes, route parameters, search parameters, a route guard, programmatic navigation, a lazy admin page, a 404 page |
| `examples/data-router/` | The same shop in data mode (at `/data`): `createBrowserRouter`, loaders, `useLoaderData`, `useNavigation`, an error element, a lazy route |
| `tasks/01-routes/` | Routes, a layout route and `NavLink`s |
| `tasks/02-params-nested/` | A product page from `:productId`, and nested account routes |
| `tasks/03-navigation/` | A route guard, a login page that returns you, filters in the URL, a Back button |
| `assignments/homework-three/` | Routes in data mode: loaders, an error element, a lazy route |
| `solutions/` | Solutions for every task and the homework |

`src/data/products.ts` has the typed products; `src/data/api.ts` is a pretend asynchronous server.
