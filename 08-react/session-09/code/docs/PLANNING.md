# ShopLite Admin: project plan

## 1. Goal and users

ShopLite's staff need a private web app to keep the catalogue up to date and follow orders. **Users:** 2–3 admins,
on laptops at the office and sometimes on a phone. **Success:** a price change takes under a minute, with no
developer involved.

## 2. User stories (MVP)

| # | As an admin, I want to… | So that… | Acceptance criteria |
|---|---|---|---|
| 1 | sign in with my email and password | only staff can change the store | Wrong details show "Wrong email or password."; after signing in I return to the page I asked for |
| 2 | see and search every product | I find one quickly | Name, category, price, stock (sold out highlighted); search filters as I type and is kept in the URL |
| 3 | edit a product's name, category, price, stock and description | the store shows the right information | Invalid fields are explained next to the field; "Saved." after saving; the list shows the change |
| 4 | add a new product | new stock goes on sale the same day | Same checks as editing; duplicate names are refused; I land on the new product's page |
| 5 | see the latest orders | I can prepare shipments | Order number, customer, governorate, total, status, date in Cairo time |

**Later (not in the MVP):** delete products, change an order's status, upload photos, several admin roles.

## 3. Routes

| URL | Page | Access |
|---|---|---|
| `/login` | Sign in | Everyone |
| `/products` (`?q=`) | Product list and search | Signed in |
| `/products/new` | New product (lazy) | Signed in |
| `/products/:id` | Edit a product | Signed in |
| `/orders` | Orders (lazy) | Signed in |
| anything else | Not found | Everyone |

## 4. Component tree

```text
<AppProviders>                 QueryClientProvider → AuthProvider
  <RouterProvider>
    /login        LoginPage
    RequireAuth   (redirects to /login)
      RootLayout  sidebar <nav> + <main><Outlet/></main>
        ProductsPage      search, table → Link to ProductEditPage
        ProductEditPage   ProductForm (shared)
        ProductCreatePage ProductForm (shared)
        OrdersPage        table
    ErrorPage     (errorElement: 404 and crashes)
```

## 5. State: where each piece lives

| State | Kind | Where |
|---|---|---|
| Signed-in user and token | Global, rarely changes | `AuthProvider` (context) + `sessionStorage` |
| Products, a product, orders | **Server state** | TanStack Query cache (`queries.ts`) |
| Search text | URL state | `?q=` with `useSearchParams` |
| Form fields and their errors | Local | `ProductForm` (uncontrolled inputs + `FormData`) |
| Saving / loading / error | Derived from queries and mutations | `isPending`, `isError`, `error` |

No Redux: the only global client state is the session.

## 6. API contract (the mock API now, the Node.js API in Course 09)

All JSON. Errors: `{ "message": "…", "errors"?: { "field": "…" } }`. Writes need `Authorization: Bearer <token>`.

| Method and path | Body | Success | Errors |
|---|---|---|---|
| `POST /api/login` | `{ email, password }` | `200 { token, user }` | `401` |
| `GET /api/products?q=` | | `200 Product[]` | |
| `GET /api/products/:id` | | `200 Product` | `404` |
| `POST /api/products` | `ProductInput` | `201 Product` | `401`, `422` |
| `PUT /api/products/:id` | `ProductInput` | `200 Product` | `401`, `404`, `422` |
| `DELETE /api/products/:id` | | `204` | `401` |
| `GET /api/orders` | | `200 Order[]` | `401` |

Types: `src/api/types.ts`.

## 7. Folder structure

```text
src/
  app/          router, providers, layout, error page
  api/          client.ts (apiFetch, ApiError), types.ts
  components/   shared UI (Status: Loading, ErrorMessage)
  features/
    auth/       context, provider, RequireAuth, LoginPage
    products/   api.ts, queries.ts, pages, ProductForm
    orders/     OrdersPage
  mocks/        MSW handlers, in-memory db (browser and tests)
  test/         setup, renderApp
```

## 8. Milestones

1. Setup: Vite + TS + lint + tests + CI (day 1)
2. API client, mocks, auth and layout (day 2)
3. Products list and edit (day 3)
4. New product, orders (day 4)
5. Accessibility and performance pass, deploy (day 5)
