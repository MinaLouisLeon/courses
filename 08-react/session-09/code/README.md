# Session 9 code: ShopLite Admin

A complete, small React app built the way a real one is: planned (`docs/PLANNING.md`), structured by feature, with
server state in TanStack Query, auth in a context, a typed API client, a mock API (MSW) so it runs without a back
end, tests, and deployment files.

```bash
cd code
npm install
npm run mocks                       # once: puts MSW's service worker in public/
npm run dev                         # http://localhost:5173, sign in with admin@shoplite.test / shoplite
npm test                            # the app's tests, the tasks and the homework
npm run build && npm run preview    # the production build
npm run task tasks/01-api-client    # check one task
```

| Folder | What's inside |
|---|---|
| `docs/` | `PLANNING.md` (stories, routes, components, state, API contract), `DEPLOYMENT.md` |
| `src/app/` | Router (`routes.tsx`), providers, layout, error page, app tests |
| `src/api/` | `apiFetch` and `ApiError`, shared types |
| `src/features/` | `auth/`, `products/`, `orders/` |
| `src/mocks/` | The mock API (MSW handlers and an in-memory db), used in the browser and in tests |
| `tasks/01-api-client/` | Write the API client |
| `tasks/02-queries/` | Write the TanStack Query hooks |
| `assignments/homework-nine/` | The "New product" page |
| `public/_redirects`, `netlify.toml`, `vercel.json`, `.github/workflows/deploy.yml` | Deployment |
