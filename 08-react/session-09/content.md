---
track: React Track
course: React
courseShort: RE
courseNo: "08"
session: 9
title: Building a React App
subtitle: From a plan to a deployed app, with ShopLite Admin
glyph: "R"
version: "1.0"
objectives:
  - Plan a React app with user stories, routes, a component tree, a state map and an API contract
  - Set up a project with Vite, TypeScript, linting, tests and environment variables
  - Organise code by feature, with shared components, a router, providers and error pages
  - Choose where each piece of state lives, and manage server state with TanStack Query
  - Integrate an API through one typed client, with loading, error and validation states, and a mock API (MSW)
  - Build, configure and deploy a single-page app, with CI and the rewrite rule every host needs
prerequisites:
  - "Sessions 1–8: components, routing, Redux, testing, hooks, performance, context"
  - "HTTP basics: methods, status codes, JSON"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: ShopLite Admin, a complete Vite + React + TypeScript app. `npm run mocks` once, then `npm run dev`; sign in with admin@shoplite.test / shoplite"
  - "`code/docs/`: `PLANNING.md` (the plan used in this session) and `DEPLOYMENT.md`"
  - "`code/tasks/` and `code/solutions/`: the API client; TanStack Query hooks"
  - "`code/assignments/homework-nine/`: the New product page"
outline:
  - Project Planning and Setup
  - Component Structure
  - State Management
  - API Integration
  - Deployment
flow:
  - "Planning ShopLite Admin; setting up the project"
  - "Folders by feature, routes, layouts, providers"
  - "Where state lives; server state with TanStack Query; task 02"
  - "The API client, errors, forms and the mock API; task 01"
  - "Build, environment variables, hosting and CI; homework nine"
titleNotes: |
  Eight sessions of React pieces. Today we put them together the way a team does: decide what to build, set up a
  project that stays healthy, structure it so it can grow, connect it to an API, and ship it. The app is ShopLite
  Admin, the staff side of the store; Course 09 builds its real back end.
agendaNotes: |
  Five outline topics, following the life of a project. Task 01 (the API client) comes before task 02 (queries) in
  the code, but we teach state first: decide what the app needs, then how it gets it.
---

# Building a React App

Knowing components, hooks and routing is not the same as building an app. A real project needs decisions made
**before** coding (what to build, for whom, in what order), a **setup** that keeps quality up, a **structure** that
stays readable as it grows, a clear answer to **where each piece of state lives**, a reliable way to **talk to the
API**, and a **deployment** that's automatic. This session walks through all of it with **ShopLite Admin**: the
staff app for managing ShopLite's products and orders. Its plan is in `code/docs/PLANNING.md`, and the finished app
is in `code/`.

::: ar
معرفة الـ components والـ hooks والـ routing لا تعني القدرة على بناء تطبيق. المشروع الحقيقي يحتاج قرارات قبل الكود، وإعداداً يحافظ على الجودة، وبنية تبقى واضحة مع النمو، وإجابة واضحة عن مكان كل state، وطريقة موثوقة للتعامل مع الـ API، ونشراً تلقائياً. نطبق ذلك على ShopLite Admin، تطبيق الموظفين لإدارة المنتجات والطلبات.
:::

```slide
type: section
title: Project Planning and Setup
subtitle: Decide what to build, then set up a project that stays healthy
```

## Project Planning and Setup

### Plan before you code

An hour of planning saves days of rewriting. The plan doesn't need to be long; ShopLite Admin's fits on two pages:

1. **Goal and users.** Who uses it, on what devices, and what success means. *2–3 admins, mostly laptops; a price
   change takes under a minute.*
2. **User stories with acceptance criteria.** *"As an admin, I want to edit a product's price, so that the store
   shows the right information."* Acceptance criteria turn the story into checks (and later into tests): *invalid
   fields are explained next to the field; "Saved." appears; the list shows the change.*
3. **The MVP and "later".** The smallest version that's useful (sign in, list, search, edit, add, orders), and what
   waits (deleting, photos, roles).
4. **Routes.** Every URL, its page, and who can see it.
5. **The component tree.** Pages, layouts, shared components; what's reused (one `ProductForm` for create and edit).
6. **The state map.** Each piece of state and where it lives (the State Management topic).
7. **The API contract.** Every endpoint, its body, its responses and errors. Agreeing on it early lets the front end
   and back end teams work at the same time, and lets you mock the API.
8. **Milestones.** Small, demo-able steps: setup, then auth and layout, then products, then orders, then deploy.

Low-fidelity wireframes (Course 04) go with the stories: a sketch of each page is enough.

### Setting up the project

```bash
npm create vite@latest shoplite-admin -- --template react-ts
cd shoplite-admin
npm install react-router @tanstack/react-query
npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom msw oxlint
```

Then, before the first feature:

| Setup step | Why |
|---|---|
| **TypeScript strict** (the template's default) | Catch mistakes while typing, and document shapes (`src/api/types.ts`) |
| **A linter** (oxlint or ESLint with `eslint-plugin-react-hooks`) and **Prettier** | One style, the rules of hooks enforced |
| **Tests** (Vitest + Testing Library + MSW) with one passing test | So the second test is easy to write |
| **Scripts**: `dev`, `build`, `preview`, `test`, `lint`, `check` | The same commands for everyone and for CI |
| **Git** with `.gitignore`, small commits, branches and pull requests (Course 13) | History, reviews, rollbacks |
| **CI** that runs lint, tests and build on every push | Nothing broken reaches `main` |
| **Environment variables** (`.env`, `.env.example`) | Configuration per environment, out of the code |
| **Path conventions**: imports with extensions, a `src/` layout | Predictable, tool-friendly code |

### Environment variables

Vite loads `.env`, `.env.local`, `.env.[mode]` and `.env.[mode].local` and exposes variables that start with
**`VITE_`** as `import.meta.env.VITE_…`. Type them in `src/vite-env.d.ts`:

```ini
# .env (committed): defaults for everyone
VITE_API_URL=/api
VITE_MOCK_API=true
```

```ts
interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_MOCK_API?: string;
}
```

They're replaced **at build time** and end up in the JavaScript that anyone can download. **Never put secrets in
them**: API keys and passwords belong on the server. `.env.local` (not committed) overrides values on your machine;
`.env.example` shows teammates what they can set.

::: deprecated Create React App and `REACT_APP_` variables → Vite and `VITE_` variables
#### What it is
Create React App (`npx create-react-app`) set up a webpack project with Jest, and exposed environment variables
starting with `REACT_APP_` as `process.env.REACT_APP_…`.

#### Why it's deprecated
The React team deprecated Create React App in February 2025: it's slow, unmaintained and stuck on old tools. The
React docs recommend a framework (React Router in framework mode, Next.js, Expo) or a build tool such as Vite.

#### What replaced it
`npm create vite@latest` (or a framework's starter), `VITE_` variables read through `import.meta.env`, and Vitest
for tests.

#### When you'll still see it
In many existing projects and tutorials; migrating to Vite is usually a matter of hours (Session 1's box has the
steps).
:::

::: ar
ساعة تخطيط توفر أياماً من إعادة الكتابة. الخطة القصيرة تكفي: الهدف والمستخدمون، و user stories مع acceptance criteria تتحول لاحقاً إلى اختبارات، والـ MVP وما يؤجَّل، والـ routes، وشجرة الـ components، وخريطة الـ state، وعقد الـ API الذي يسمح بالعمل المتوازي وبالـ mock، ومراحل صغيرة قابلة للعرض.
نُعد المشروع بـ Vite و TypeScript و linter واختبارات و scripts موحدة و Git و CI قبل أول ميزة. متغيرات البيئة التي تبدأ بـ VITE_ تُستبدل وقت البناء وتصل إلى المتصفح، فلا نضع فيها أسراراً أبداً.
:::

```slide
type: cards
title: A two-page plan
cards:
  - title: "Users and stories"
    text: "Who, why, and acceptance criteria that become tests."
    icon: "A"
  - title: "Routes and components"
    text: "Every URL; the tree; what's shared."
    icon: "≡"
    color: teal
  - title: "State map"
    text: "Each piece of state and where it lives."
    icon: "●"
  - title: "API contract"
    text: "Endpoints, bodies, errors: mock it, build in parallel."
    icon: "⇄"
    color: teal
notes: |
  Open code/docs/PLANNING.md and walk through it. Ask: which acceptance criterion would you test first?
```

```slide
type: code
title: Setting up
lang: bash
file: Terminal
steps:
  - caption: "**Create** the project and add the libraries."
    code: |
      npm create vite@latest shoplite-admin -- --template react-ts
      npm install react-router @tanstack/react-query
      npm install -D vitest jsdom @testing-library/react @testing-library/user-event msw oxlint
  - caption: "**Environment variables**: VITE_ prefix, read at build time, never secrets."
    lang: ini
    file: .env
    code: |
      VITE_API_URL=/api
      VITE_MOCK_API=true
  - caption: "**Type** them, and read them with import.meta.env."
    lang: ts
    file: src/vite-env.d.ts
    code: |
      interface ImportMetaEnv {
        readonly VITE_API_URL?: string;
        readonly VITE_MOCK_API?: string;
      }

      const BASE = import.meta.env.VITE_API_URL ?? "/api";
notes: |
  Lint, tests and CI go in before the first feature: they're cheapest to add on day one.
```

```slide
type: section
title: Component Structure
subtitle: Folders by feature, routes, layouts and providers
```

## Component Structure

### Organise by feature

Small projects can group files by type (`components/`, `hooks/`, `pages/`). As the app grows, related files end up
far apart, and every feature touches every folder. **Group by feature** instead: everything about products in one
folder, with shared pieces kept separate:

```text
src/
  app/            routes.tsx, AppProviders.tsx, queryClient.ts, RootLayout.tsx, ErrorPage.tsx
  api/            client.ts (apiFetch, ApiError), types.ts
  components/     shared UI: Status.tsx (Loading, ErrorMessage), format.ts
  features/
    auth/         AuthContext.ts, AuthProvider.tsx, RequireAuth.tsx, LoginPage.tsx
    products/     api.ts, queries.ts, validation.ts, ProductForm.tsx, ProductsPage.tsx, ProductEditPage.tsx …
    orders/       OrdersPage.tsx
  mocks/          handlers.ts, db.ts, browser.ts, server.ts
  test/           setup.ts, renderApp.tsx
```

Rules that keep it clean:

- **Features import from `api/`, `components/` and their own folder**; a feature imports another feature only
  through its public hooks (`useAuth`), never its internals.
- **Tests sit next to the code** (`app.test.tsx`), or in a feature's folder.
- **One component per file**, named like the component; contexts and hooks in `.ts` files, so Fast Refresh works.
- **Pages stay thin**: they combine hooks and components. Logic goes into hooks (`useProducts`) and pure functions
  (`validateProduct`), which are easy to test.

### Routes, layouts and guards

All URLs live in one file (`src/app/routes.tsx`), in React Router's data mode (Session 3):

```tsx
export const routes: RouteObject[] = [
  { path: "/login", element: <LoginPage /> },
  {
    element: <RequireAuth />,                     // a guard: signed-out users go to /login
    errorElement: <ErrorPage />,                  // 404s and crashes below land here
    children: [
      {
        element: <RootLayout />,                  // sidebar + <Outlet />
        children: [
          { index: true, element: <Navigate to="/products" replace /> },
          { path: "products", element: <ProductsPage /> },
          { path: "products/new", lazy: async () => ({ Component: (await import("…/ProductCreatePage.tsx")).ProductCreatePage }) },
          { path: "products/:id", element: <ProductEditPage /> },
          { path: "orders", lazy: async () => ({ Component: (await import("…/OrdersPage.tsx")).default }) },
        ],
      },
    ],
  },
];
```

- **Layout routes** render shared chrome once (the sidebar), with `<Outlet />` for the page.
- **Guard routes** (`RequireAuth`) check a condition and either render `<Outlet />` or redirect, remembering where
  the user wanted to go (`state={{ from }}`).
- **`errorElement`** catches unknown URLs and errors thrown while rendering, so one broken page never blanks the app.
- **`lazy`** splits rarely used pages into their own chunks (Session 7).

### Providers

All providers are composed in one component, in dependency order (Session 8). `AuthProvider` uses the query client
(to clear cached data on sign-out), so it goes inside `QueryClientProvider`:

```tsx
export function AppProviders({ children, client }: { children: ReactNode; client?: QueryClient }) {
  const [queryClient] = useState(() => client ?? makeQueryClient());   // one client for the app's lifetime
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>{children}</AuthProvider>
    </QueryClientProvider>
  );
}
```

The optional `client` prop lets tests pass a fresh client each time. `renderApp()` in `src/test/renderApp.tsx`
renders the real routes in a memory router with these providers, so app tests look like real use.

### Reusable components

Shared components (`Loading`, `ErrorMessage`, `ProductForm`) give the app a consistent look and behaviour: every
page shows loading the same way, every error has the same "Try again". `ProductForm` serves both creating and
editing: it receives `initial` values, a `submitLabel`, a `busy` flag, `serverErrors`, and calls `onSubmit` with
the checked input. The pages own the data; the form owns only its fields.

::: ar
في المشاريع الصغيرة نجمع الملفات حسب النوع، ومع النمو نجمعها حسب الميزة: كل ما يخص المنتجات في مجلد واحد، والأجزاء المشتركة منفصلة. الميزة لا تستورد تفاصيل ميزة أخرى بل الـ hooks العامة فقط، والاختبارات بجانب الكود، والصفحات رفيعة تجمع الـ hooks والـ components.
كل الـ routes في ملف واحد: layout routes للهيكل المشترك، و guard routes للتحقق من تسجيل الدخول، و errorElement للأخطاء والصفحات غير الموجودة، و lazy لتقسيم الصفحات النادرة. والـ providers في component واحد بترتيب الاعتماد، والـ components المشتركة مثل ProductForm تعطي سلوكاً موحداً.
:::

```slide
type: diagram
title: ShopLite Admin's structure
steps:
  - caption: "**Providers** wrap the **router**; **guards** and **layouts** wrap the pages."
    nodes:
      - { id: prov, label: "AppProviders: Query + Auth", x: 0.3, y: 1.4, w: 3.4, h: 0.9, style: accent }
      - { id: guard, label: "RequireAuth", x: 4.2, y: 1.4, w: 2.4, h: 0.9, style: mist }
      - { id: layout, label: "RootLayout: nav + Outlet", x: 7.1, y: 1.4, w: 3.0, h: 0.9, style: mist }
      - { id: page, label: "Pages", x: 10.6, y: 1.4, w: 1.6, h: 0.9, style: teal }
    edges:
      - [prov, guard]
      - [guard, layout]
      - [layout, page]
  - caption: "**Pages** use **feature hooks**, which use the **API client**."
    nodes:
      - { id: p2, label: "ProductsPage", x: 0.3, y: 1.4, w: 2.8, h: 0.9, style: teal }
      - { id: q, label: "useProducts (queries.ts)", x: 3.6, y: 1.4, w: 3.4, h: 0.9, style: accent }
      - { id: a, label: "getProducts (api.ts)", x: 7.5, y: 1.4, w: 2.6, h: 0.9, style: mist }
      - { id: c, label: "apiFetch", x: 10.6, y: 1.4, w: 1.6, h: 0.9, style: mist }
    edges:
      - [p2, q]
      - [q, a]
      - [a, c]
notes: |
  Open src/ in the editor alongside this slide: every box is a file.
```

```slide
type: code
title: Routes, guards and layouts
lang: tsx
file: src/app/routes.tsx
steps:
  - caption: "**One file** with every URL; a **guard**, a **layout**, an **errorElement**."
    code: |
      { path: "/login", element: <LoginPage /> },
      {
        element: <RequireAuth />,
        errorElement: <ErrorPage />,
        children: [{ element: <RootLayout />, children: [ … ] }],
      }
  - caption: "Pages, two of them **lazy**."
    code: |
      { path: "products", element: <ProductsPage /> },
      { path: "products/new", lazy: async () => ({ Component: (await import("…")).ProductCreatePage }) },
      { path: "products/:id", element: <ProductEditPage /> },
      { path: "orders", lazy: async () => ({ Component: (await import("…")).default }) },
  - caption: "The **guard** redirects and remembers where you were going."
    file: src/features/auth/RequireAuth.tsx
    code: |
      export function RequireAuth() {
        const { user } = useAuth();
        const location = useLocation();
        if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
        return <Outlet />;
      }
notes: |
  Run the app, open /orders signed out: you land on /login, and after signing in you're back on /orders.
```

```slide
type: section
title: State Management
subtitle: Decide where each piece of state lives
```

## State Management

### Kinds of state

Most state-management trouble comes from putting state in the wrong place. Sort every piece of state into one of
these:

| Kind | Examples in ShopLite Admin | Where it lives |
|---|---|---|
| **Local UI state** | A form's errors, an open menu, a "busy" flag | `useState` in the component |
| **URL state** | The search text, a page number, a selected tab | The URL: `useSearchParams`, route params |
| **Server state** | Products, a product, orders | A data library's cache: **TanStack Query** |
| **Global client state** | The signed-in user | Context (+ `useReducer` if it has many actions) |
| **Derived state** | "6 products", "Sold out", `isPending` | Computed during render, never stored |
| **Persisted state** | The session across reloads | `sessionStorage`/`localStorage`, read once |

ShopLite Admin's state map (`PLANNING.md`, section 5) uses no Redux: the only global client state is the session.
The storefront (ShopLite milestone 6) has more of it (the cart, the wishlist), and uses Redux Toolkit (Session 4).

### URL state

If a user would expect to **share, bookmark or refresh** a view and see the same thing, its state belongs in the URL:

```tsx
const [params, setParams] = useSearchParams();
const q = params.get("q") ?? "";
<input type="search" value={q} onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} />
```

`replace: true` avoids adding a history entry per keystroke.

### Server state is different

Data from the server isn't really *yours*: it's a cached copy of something that can change elsewhere. Managing it
by hand (`useEffect` + `useState` + loading and error flags, Session 6) means re-solving caching, deduplication,
refetching, cancellation and invalidation in every component. **TanStack Query** does all of it:

```ts
// features/products/queries.ts
export const productKeys = {
  all: ["products"] as const,
  list: (q: string) => ["products", "list", q] as const,
  detail: (id: string) => ["products", "detail", id] as const,
};

export function useProducts(q: string) {
  return useQuery({
    queryKey: productKeys.list(q),                     // the cache key: one entry per search
    queryFn: ({ signal }) => getProducts(q, signal),   // cancelled when the key changes
    placeholderData: keepPreviousData,                 // keep the last results on screen while the next load
  });
}
```

```tsx
const { data: products, isPending, isError, error, refetch } = useProducts(q);
if (isPending) return <Loading label="Loading products…" />;
if (isError) return <ErrorMessage error={error} onRetry={() => void refetch()} />;
```

- The **query key** identifies the data. Components that use the same key share one request and one cache entry.
- **`staleTime`** (30 s here, set in `makeQueryClient`) says how long data counts as fresh: no refetch when a user
  comes back to a page quickly. After that, TanStack Query refetches in the background when a component mounts or
  the window regains focus.
- **Retries**: failed queries are retried, except for 4xx errors (`retry` in `makeQueryClient`), which won't fix
  themselves.

### Mutations and invalidation

Changes go through **mutations**. After a successful save, update what you know and mark the rest as stale:

```ts
export function useUpdateProduct(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ProductInput) => updateProduct(id, input),
    onSuccess: (saved) => {
      queryClient.setQueryData(productKeys.detail(id), saved);              // the edit page shows it at once
      return queryClient.invalidateQueries({ queryKey: productKeys.all });  // every products list refetches
    },
  });
}
```

```tsx
const update = useUpdateProduct(id);
<ProductForm busy={update.isPending} onSubmit={(input) => update.mutate(input)} />
{update.isSuccess && <p role="status">Saved.</p>}
```

**Optimistic updates** go one step further: change the cache *before* the server answers (`onMutate`), and roll back
in `onError`. They make apps feel instant; use them for small, likely-to-succeed changes (a like, a toggle).

### TanStack Query, RTK Query or router loaders?

All three manage server state. **RTK Query** (Session 4) fits apps that already use Redux Toolkit. **TanStack Query**
works with any state setup and has the largest ecosystem. **React Router loaders** (Session 3) fetch before a route
renders, which avoids loading spinners after navigation; they combine well with TanStack Query
(`queryClient.ensureQueryData` in a loader). Pick one per app.

::: ar
أغلب مشكلات الـ state سببها وضعه في المكان الخطأ. نصنّفه: state محلي للواجهة في useState، و state في الـ URL للبحث والصفحات، و server state في cache مكتبة مثل TanStack Query، و state عام للعميل مثل المستخدم في context، و state مشتق نحسبه أثناء الـ render، و state محفوظ في التخزين نقرؤه مرة.
بيانات الخادم نسخة مخزنة مؤقتاً قد تتغير في مكان آخر، و TanStack Query يتولى التخزين المؤقت ودمج الطلبات وإعادة الجلب والإلغاء: الـ query key يحدد البيانات، و staleTime يحدد مدة اعتبارها حديثة. التغييرات تتم عبر mutations، وبعد النجاح نحدّث ما نعرفه ونجعل الباقي قديماً بـ invalidateQueries، ويمكن استخدام optimistic updates للتغييرات الصغيرة.
:::

```slide
type: cards
title: Where does this state live?
cards:
  - title: "Local"
    text: "Form errors, a menu, busy flags: useState."
    icon: "○"
  - title: "URL"
    text: "Search, page, tab: useSearchParams."
    icon: "#"
    color: teal
  - title: "Server"
    text: "Products, orders: TanStack Query."
    icon: "⇄"
  - title: "Global client"
    text: "The signed-in user: context."
    icon: "●"
    color: teal
notes: |
  And derived state: never stored. Ask the class where "the cart" lives in the storefront (global client state,
  persisted; Redux Toolkit in milestone 6).
```

```slide
type: code
title: Server state with TanStack Query
lang: ts
file: src/features/products/queries.ts
steps:
  - caption: "**Query keys** in one place."
    code: |
      export const productKeys = {
        all: ["products"] as const,
        list: (q: string) => ["products", "list", q] as const,
        detail: (id: string) => ["products", "detail", id] as const,
      };
  - caption: "A **query**: cached by key, cancelled, the old data kept while loading."
    code: |
      export function useProducts(q: string) {
        return useQuery({
          queryKey: productKeys.list(q),
          queryFn: ({ signal }) => getProducts(q, signal),
          placeholderData: keepPreviousData,
        });
      }
  - caption: "A **mutation**: update the detail, **invalidate** the lists."
    code: |
      return useMutation({
        mutationFn: (input: ProductInput) => updateProduct(id, input),
        onSuccess: (saved) => {
          queryClient.setQueryData(productKeys.detail(id), saved);
          return queryClient.invalidateQueries({ queryKey: productKeys.all });
        },
      });
  - caption: "The page reads **isPending**, **isError**, **data**."
    lang: tsx
    file: src/features/products/ProductsPage.tsx
    code: |
      const { data: products, isPending, isError, error, refetch } = useProducts(q);
      if (isPending) return <Loading label="Loading products…" />;
      if (isError) return <ErrorMessage error={error} onRetry={() => void refetch()} />;
notes: |
  Edit a product's price in the app, go back to the list: it shows the new price because the mutation invalidated
  the lists.
```

```slide
type: lab
label: Task
title: "Task 02: TanStack Query hooks"
goal: Products from the cache, and lists that stay fresh after a save.
tasks:
  - "Open `code/tasks/02-queries/queries.ts`"
  - "useProducts: the list key, the signal, keepPreviousData"
  - "useProduct: the detail key"
  - "useUpdateProduct: setQueryData + invalidateQueries"
  - "npm run task tasks/02-queries"
starter: code/tasks/02-queries/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  The cache test counts requests to the mock API: a second component with the same key makes no new request.
  Solution in solutions/02-queries/.
```

::: task Task 02: TanStack Query hooks
In `tasks/02-queries/queries.ts`, write `useProducts(q)` (a query under `productKeys.list(q)` that passes the
`signal` to `getProducts` and keeps the previous data while loading), `useProduct(id)` (under
`productKeys.detail(id)`), and `useUpdateProduct(id)`, a mutation that saves the product, puts the saved product
into the detail cache, and invalidates every products query.
:::

::: solution
```ts
export function useProducts(q: string) {
  return useQuery({
    queryKey: productKeys.list(q),
    queryFn: ({ signal }) => getProducts(q, signal),
    placeholderData: keepPreviousData,
  });
}

export function useProduct(id: string) {
  return useQuery({ queryKey: productKeys.detail(id), queryFn: ({ signal }) => getProduct(id, signal) });
}

export function useUpdateProduct(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ProductInput) => updateProduct(id, input),
    onSuccess: (saved: Product) => {
      queryClient.setQueryData(productKeys.detail(id), saved);
      return queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
  });
}
```

Returning the `invalidateQueries` promise from `onSuccess` makes the mutation wait for the refetch, so
`isPending` stays true until the list is up to date. `productKeys.all` is a prefix: it matches every list and every
detail.
:::

```slide
type: section
title: API Integration
subtitle: One typed client, clear errors, and a mock API
```

## API Integration

### One client for every request

Calling `fetch` directly in components scatters the base URL, headers, JSON handling and error checks across the
app. Put them in **one function**, and write thin, typed endpoint functions on top:

```ts
// src/api/client.ts
const BASE = import.meta.env.VITE_API_URL ?? "/api";

export class ApiError extends Error {
  readonly status: number;                       // 0 = the network failed
  readonly fieldErrors: Record<string, string>;  // from 422 responses
  constructor(status: number, message: string, fieldErrors: Record<string, string> = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

export async function apiFetch<T>(path: string, { method = "GET", body, query, signal }: Options = {}): Promise<T> {
  const url = new URL(`${BASE}${path}`, window.location.origin);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  }
  const headers: Record<string, string> = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  let response: Response;
  try {
    response = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ApiError(0, "Network error: check your connection.");
  }
  if (response.status === 204) return undefined as T;
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const payload = (data ?? {}) as { message?: string; errors?: Record<string, string> };
    throw new ApiError(response.status, payload.message ?? `Request failed (${response.status})`, payload.errors);
  }
  return data as T;
}
```

```ts
// src/features/products/api.ts
export const getProducts = (q = "", signal?: AbortSignal) => apiFetch<Product[]>("/products", { query: { q }, signal });
export const updateProduct = (id: string, input: ProductInput) =>
  apiFetch<Product>(`/products/${encodeURIComponent(id)}`, { method: "PUT", body: input });
```

`fetch` only rejects when the **network** fails; a 404 or 500 is a successful `fetch` with `response.ok === false`.
That's why the client checks `ok` itself. Types such as `apiFetch<Product[]>` describe what you *expect*; for data
you don't control, validate it at runtime with a schema library such as **Zod** (Course 06).

### Authentication

`AuthProvider` signs in with `POST /api/login`, keeps the session in `sessionStorage`, and hands the token to the
client with `setAuthToken()`, which adds `Authorization: Bearer …` to every request. On sign-out it clears the
token, the storage and the query cache (so the next user never sees the previous user's data). In production,
prefer an **httpOnly cookie** set by the server: JavaScript can't read it, so an XSS bug can't steal it (Course 09).

### Loading, empty and error states

Every screen that loads data has at least four states, and the plan should say what each looks like:

| State | ShopLite Admin |
|---|---|
| Loading | `<p role="status">Loading products…</p>` (a skeleton for slower pages) |
| Empty | "No products match “sofa”." |
| Error | The server's message in `role="alert"`, with **Try again** (`refetch`) |
| Success | The table; dimmed while the next search loads (`isPlaceholderData`) |

### Forms and validation

`ProductForm` checks the fields with `validateProduct` (`features/products/validation.ts`) before sending, for quick
feedback; the server checks again, because the client can always be bypassed. Server errors come back as
`422 { message, errors: { field: "…" } }`, and the form shows them next to the fields, with `aria-invalid` and
`aria-describedby` so screen readers announce them (Course 02). The same rules file is used by the mock API, so
both sides agree.

### A mock API with MSW

The back end (Course 09) doesn't exist yet, but the contract does. **MSW** implements it in the browser with a
service worker, and in Node for tests, with the same handlers (Session 5):

```ts
// src/mocks/handlers.ts
http.put("*/api/products/:id", async ({ request, params }) => {
  const denied = unauthorized(request);
  if (denied) return denied;                                    // 401 without the token
  const input = (await request.json()) as ProductInput;
  const errors = validateProduct(input);
  if (Object.keys(errors).length) return HttpResponse.json({ message: "Please fix the highlighted fields.", errors }, { status: 422 });
  …
  return HttpResponse.json(db.products[index]);
}),
```

```ts
// src/main.tsx: start the worker before rendering, only when mocks are on
if (import.meta.env.VITE_MOCK_API === "true") {
  const { worker } = await import("./mocks/browser.ts");        // not in the bundle when mocks are off
  await worker.start({ onUnhandledFrame: "bypass" });
}
```

`npm run mocks` (`msw init public`) copies the service worker script into `public/`. When the real API is ready,
set `VITE_MOCK_API=false` and `VITE_API_URL` to its address; nothing else changes. Add a `delay` to the handlers to
see loading states, and `server.use(…)` in tests to simulate failures.

### Talking to another origin

If the API is on another origin (`https://api.shoplite.example`), the **server** must allow it with CORS headers
(Course 09). During development, avoid CORS entirely with Vite's proxy:
`server: { proxy: { "/api": "http://localhost:3000" } }` in `vite.config.ts`, and keep `VITE_API_URL=/api`.

::: deprecated `axios` interceptors everywhere and `componentDidMount` fetching → one `fetch` client and a data library
#### What it is
Older React apps fetched in `componentDidMount` (or `useEffect`) in each component, often with **axios** and
global interceptors that added tokens and handled errors, plus hand-written loading flags in Redux.

#### Why it's deprecated
`fetch` is built into every browser and Node.js 18+, supports `AbortSignal`, and works with streaming, so axios is
no longer needed for most apps (it's still a fine library). Fetching in components duplicates caching, retries and
race-condition handling everywhere.

#### What replaced it
A small typed client around `fetch` (`apiFetch`), and a data library (TanStack Query, RTK Query, SWR) or router
loaders for caching and loading states.

#### When you'll still see it
axios is common in existing codebases and works well; keep it there, wrapped in one client module.
:::

::: ar
بدل استدعاء fetch مباشرة في الـ components نكتب دالة واحدة apiFetch تتولى الـ base URL والـ headers والـ JSON والأخطاء، وفوقها دوال صغيرة مكتوبة الأنواع لكل endpoint. fetch يرفض فقط عند فشل الشبكة، أما 404 و 500 فنتحقق منها بـ response.ok ونحوّلها إلى ApiError.
AuthProvider يحفظ الجلسة ويمرر الـ token إلى العميل، ويمسح الـ cache عند الخروج، والأفضل في الإنتاج httpOnly cookie. كل شاشة لها حالات: تحميل وفارغ وخطأ مع إعادة المحاولة ونجاح. النموذج يتحقق قبل الإرسال والخادم يتحقق مجدداً ويرجع أخطاء الحقول بـ 422. وحتى يجهز الخادم، يطبق MSW عقد الـ API في المتصفح وفي الاختبارات بنفس الـ handlers.
:::

```slide
type: code
title: One API client
lang: ts
file: src/api/client.ts
steps:
  - caption: "**ApiError**: the status (0 = network) and field errors."
    code: |
      export class ApiError extends Error {
        readonly status: number;
        readonly fieldErrors: Record<string, string>;
        constructor(status: number, message: string, fieldErrors: Record<string, string> = {}) { … }
      }
  - caption: "**URL**, **query**, **headers**, **token**, in one place."
    code: |
      const url = new URL(`${BASE}${path}`, window.location.origin);
      for (const [key, value] of Object.entries(query ?? {})) {
        if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
      }
      const headers: Record<string, string> = { Accept: "application/json" };
      if (body !== undefined) headers["Content-Type"] = "application/json";
      if (authToken) headers.Authorization = `Bearer ${authToken}`;
  - caption: "fetch only rejects on **network** failure: check **ok** yourself."
    code: |
      if (response.status === 204) return undefined as T;
      const data: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const payload = (data ?? {}) as { message?: string; errors?: Record<string, string> };
        throw new ApiError(response.status, payload.message ?? `Request failed (${response.status})`, payload.errors);
      }
      return data as T;
  - caption: "Thin, typed **endpoint functions** on top."
    file: src/features/products/api.ts
    code: |
      export const getProducts = (q = "", signal?: AbortSignal) =>
        apiFetch<Product[]>("/products", { query: { q }, signal });
notes: |
  Ask: what does fetch do with a 500 response? (It resolves. That surprises everyone once.)
```

```slide
type: code
title: A mock API with MSW
lang: ts
file: src/mocks/handlers.ts
steps:
  - caption: "The **contract**, implemented: 401, 422, 200."
    code: |
      http.put("*/api/products/:id", async ({ request, params }) => {
        const denied = unauthorized(request);
        if (denied) return denied;
        const errors = validateProduct(await request.json());
        if (Object.keys(errors).length)
          return HttpResponse.json({ message: "Please fix the highlighted fields.", errors }, { status: 422 });
        …
      }),
  - caption: "In the **browser**: start the worker before rendering."
    file: src/main.tsx
    code: |
      if (import.meta.env.VITE_MOCK_API === "true") {
        const { worker } = await import("./mocks/browser.ts");
        await worker.start({ onUnhandledFrame: "bypass" });
      }
  - caption: "In **tests**: the same handlers in Node, one failure with **server.use**."
    file: src/app/app.test.tsx
    code: |
      server.use(http.get("*/api/products", () => HttpResponse.json({ message: "The server is down." }, { status: 503 }), { once: true }));
      expect(await screen.findByRole("alert")).toHaveTextContent("The server is down.");
notes: |
  DevTools → Network: the requests show "(from ServiceWorker)". Switching to the real API is two variables.
```

```slide
type: cards
title: Every data screen has four states
cards:
  - title: "Loading"
    text: "role=\"status\", or a skeleton."
    icon: "◐"
  - title: "Empty"
    text: "No products match “sofa”."
    icon: "∅"
    color: teal
  - title: "Error"
    text: "The message in role=\"alert\", and Try again."
    icon: "!"
  - title: "Success"
    text: "Dimmed while the next result loads."
    icon: "✓"
    color: teal
notes: |
  Add a delay in the mock handlers to show each state in class.
```

```slide
type: lab
label: Task
title: "Task 01: the API client"
goal: Every request through one function.
tasks:
  - "Open `code/tasks/01-api-client/client.ts`"
  - "URL from /api + path, with the query"
  - "JSON body, Accept and Authorization headers"
  - "ApiError for HTTP errors, 0 for network failures; 204"
  - "npm run task tasks/01-api-client"
starter: code/tasks/01-api-client/
done:
  - "Type check passes and all 8 tests pass"
notes: |
  The tests capture the real requests with MSW and check URL, headers and body. Solution in
  solutions/01-api-client/.
```

::: task Task 01: The API client
In `tasks/01-api-client/client.ts`, finish `apiFetch`: build the URL from `/api` and the path (against
`window.location.origin`) plus the non-empty query values; send `Accept: application/json`, a JSON body with its
content type, and `Authorization: Bearer <token>` when a token is set; turn a network failure into
`ApiError(0, "Network error: check your connection.")` unless the request was aborted; return `undefined` for 204;
and throw `ApiError(status, message, errors)` for other non-2xx responses, with `Request failed (<status>)` as the
fallback message.
:::

::: solution
The finished function is the app's own `src/api/client.ts` (shown in this topic), with the base URL fixed to
`/api`. The two details students usually miss: `fetch` resolves for 4xx and 5xx responses, so `response.ok` must be
checked; and `response.json()` throws for an empty or non-JSON body (a 500 HTML page), so it's wrapped in
`.catch(() => null)` to fall back to `Request failed (500)`.
:::

```slide
type: section
title: Deployment
subtitle: Build, configure, host, automate
```

## Deployment

### The build

`npm run build` type-checks (`tsc -p src`) and then runs `vite build`, which writes a static site to `dist/`:
`index.html`, JavaScript and CSS with content hashes in their names (`index-6EUYnRLD.js`), and everything in
`public/`. Hashed files can be cached forever (`Cache-Control: max-age=31536000, immutable`); `index.html` must not
be cached for long, so users get new versions. Check the build locally with `npm run preview`, and look at the chunk
sizes it prints (Session 7).

### The SPA rewrite rule

A single-page app has one real file, `index.html`; React Router handles every other path in the browser. If a user
refreshes `/products/lamp`, the server looks for a file at that path, doesn't find one, and returns 404. Every host
needs a rule that answers unknown paths with `index.html`:

| Host | Rule |
|---|---|
| Netlify | `public/_redirects`: `/*  /index.html  200` (or `netlify.toml`) |
| Vercel | `vercel.json`: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }` |
| Cloudflare Pages | Automatic for SPAs (no top-level `404.html`) |
| GitHub Pages | No rewrites: copy `index.html` to `404.html`; build with `--base=/<repo>/` |
| nginx | `location / { try_files $uri /index.html; }` (Course 11) |

A site served from a sub-path (`https://user.github.io/shoplite-admin/`) also needs Vite's `base` option and the
router's `basename`, both taken from `import.meta.env.BASE_URL` in `main.tsx`.

### Configuration per environment

Each environment (local, preview, production) gets its own `VITE_API_URL` and `VITE_MOCK_API`, set in the host's
dashboard or `.env.production`. Because they're built into the JavaScript, changing them means rebuilding. They are
public: secrets stay on the server.

### Hosting options

| Option | Good for |
|---|---|
| **Static hosts** (Netlify, Vercel, Cloudflare Pages, GitHub Pages) | SPAs like ShopLite Admin: connect the repository, build command `npm run build`, output `dist`; free tiers, HTTPS, a CDN, preview URLs for every pull request |
| **Object storage + CDN** (S3 + CloudFront, Azure Static Web Apps) | Teams already on a cloud provider |
| **A container** (nginx serving `dist/`) | Running next to the API on your own servers (Course 11) |
| **A server runtime** (Node.js, edge functions) | Apps with server-side rendering (Session 10) |

### Continuous integration and deployment

`.github/workflows/deploy.yml` runs on every push to `main`: install with `npm ci`, lint, test, build, and deploy
to GitHub Pages. Netlify and Vercel do the same from their dashboards, and also build a **preview deployment** for
every pull request, so reviewers can click through the change before it's merged.

### After going live

- **Error tracking** (Sentry, or similar): JavaScript errors from real users, with stack traces through source maps.
- **Analytics and Core Web Vitals** (Session 7's `web-vitals`).
- **Rollbacks**: every deployment is kept; one click goes back to the last good one.
- **A checklist** before each release (`docs/DEPLOYMENT.md`): CI green, Lighthouse ≥ 90, deep links work, the right
  API URL.

::: ar
npm run build يتحقق من الأنواع ثم يكتب موقعاً ثابتاً في dist بملفات تحمل hash في أسمائها فيمكن تخزينها مؤقتاً للأبد، بينما index.html لا يُخزّن طويلاً. ونجرب البناء بـ npm run preview.
تطبيق الصفحة الواحدة له ملف حقيقي واحد، فإذا حدّث المستخدم صفحة عميقة بحث الخادم عن ملف غير موجود وأعاد 404، لذلك يحتاج كل مستضيف قاعدة توجّه كل المسارات إلى index.html. لكل بيئة متغيراتها، وهي عامة. نستضيف على Netlify أو Vercel أو GitHub Pages أو حاوية nginx، ويشغّل CI الفحص والاختبارات والبناء والنشر مع كل push، ثم نتابع الأخطاء والأداء ونستطيع الرجوع لنسخة سابقة.
:::

```slide
type: diagram
title: Why a deep link 404s
steps:
  - caption: "Without a rule: the server looks for a **file** at /products/lamp."
    nodes:
      - { id: b, label: "Refresh /products/lamp", x: 0.4, y: 1.4, w: 3.4, h: 0.9, style: mist }
      - { id: s, label: "Static host", x: 4.6, y: 1.4, w: 2.6, h: 0.9, style: mist }
      - { id: e, label: "404: no such file", x: 8.0, y: 1.4, w: 3.4, h: 0.9, style: accent }
    edges:
      - [b, s]
      - [s, e]
  - caption: "With a **rewrite**: index.html, then React Router shows the page."
    nodes:
      - { id: b2, label: "Refresh /products/lamp", x: 0.4, y: 1.4, w: 3.4, h: 0.9, style: mist }
      - { id: s2, label: "/* → /index.html 200", x: 4.4, y: 1.4, w: 3.2, h: 0.9, style: teal }
      - { id: r2, label: "Router: ProductEditPage", x: 8.2, y: 1.4, w: 3.6, h: 0.9, style: teal }
    edges:
      - [b2, s2]
      - [s2, r2]
notes: |
  The most common deployment bug for SPAs. Show public/_redirects and vercel.json.
```

```slide
type: code
title: Deploying
lang: yaml
file: .github/workflows/deploy.yml
steps:
  - caption: "**CI**: install, lint, test, build on every push to main."
    code: |
      steps:
        - uses: actions/checkout@v5
        - uses: actions/setup-node@v5
          with: { node-version: 22, cache: npm }
        - run: npm ci
        - run: npm run lint
        - run: npm test
        - run: npm run build -- --base=/${{ github.event.repository.name }}/
  - caption: "**GitHub Pages** has no rewrites: serve the app for unknown paths."
    code: |
        - run: cp dist/index.html dist/404.html
        - uses: actions/upload-pages-artifact@v4
          with: { path: dist }
  - caption: "**Netlify** and **Vercel**: one rewrite rule."
    lang: text
    file: public/_redirects
    code: |
      /*  /index.html  200
notes: |
  On Netlify or Vercel: connect the repository, build command npm run build, output dist. Every pull request gets a
  preview URL.
```

## Homework Nine

Homework nine builds ShopLite Admin's **New product** page in `assignments/homework-nine/ProductCreatePage.tsx`:
the shared `ProductForm` with the label "Create product", the `useCreateProduct()` mutation with a disabled
"Saving…" button, the server's 422 message and field errors, and a redirect to the new product's page on success.
The tests render the whole app with the student's page at `/products/new` and check six behaviours. `npm run task
assignments/homework-nine` runs them.

Rubric (10 points): the tests pass (6); the page reuses the form and the query hooks instead of duplicating them
(2); accessible errors (alerts, `aria-invalid`, `aria-describedby`) and no type errors or warnings (2).

::: mistakes
- Starting to code without stories, routes, a state map or an API contract, then rewriting.
- Adding lint, tests and CI "later", when the codebase is already large.
- Secrets in `VITE_` variables (they're in the downloaded JavaScript).
- Grouping by file type in a large app, so every feature touches every folder.
- Calling `fetch` in components, without checking `response.ok`.
- Storing server data in `useState` or Redux by hand, with loading flags and no cache invalidation.
- Search and filters only in state, so refreshing or sharing the page loses them.
- Storing derived values (counts, totals) in state.
- Forgetting the loading, empty or error state of a screen.
- Trusting client-side validation alone, or showing server errors only as a generic message.
- Keeping the previous user's cached data after sign-out.
- No SPA rewrite rule, so deep links 404 after deployment; no `base` for sub-path hosting.
- Deploying by hand from a laptop instead of from CI.
:::

::: discussion
1. Which of ShopLite Admin's user stories would you build first, and why? What's the smallest demo after day two?
2. Your teammate wants to put products in Redux "so every page can read them". What would you suggest instead?
3. When should state go in the URL? Give two examples from ShopLite's storefront.
4. What are the risks of building the front end against a mock API? How does an agreed contract reduce them?
5. Where would you keep the auth token, and what are the trade-offs of `localStorage`, `sessionStorage` and an
   httpOnly cookie?
6. A deployment broke checkout for 20 minutes. What in your setup would have caught it earlier, or limited the
   damage?
:::

::: quiz
1. Name four things a short project plan should contain.
2. What are acceptance criteria, and how do they help testing?
3. Why agree on an API contract before building the front end?
4. Which setup steps should exist before the first feature?
5. What prefix must Vite environment variables have, when are they read, and what must never go in them?
6. What is the difference between organising by type and by feature?
7. What do layout routes, guard routes and `errorElement` each do?
8. Why compose all providers in one component, and why does `AppProviders` accept a `client` prop?
9. Name the six kinds of state, with an example of each.
10. Which state belongs in the URL?
11. Why is server state different from client state?
12. What is a query key, and what happens when two components use the same one?
13. What does `staleTime` control?
14. What does `invalidateQueries` do after a mutation?
15. What is an optimistic update, and when is it a good idea?
16. Why put every request through one client function?
17. When does `fetch` reject, and how do you detect a 404?
18. What should happen to cached data when a user signs out, and why?
19. What four states does a data screen have?
20. Why validate on the client and on the server?
21. What does MSW let you do before the back end exists?
22. Why do deep links 404 on a static host, and how do you fix it?
23. Why can hashed asset files be cached forever but `index.html` can't?
24. What does a CI deployment pipeline run, and what are preview deployments?
:::

::: answers
1. Any four: goal and users, user stories with acceptance criteria, the MVP and what's later, routes, the component tree, the state map, the API contract, milestones.
2. Concrete conditions a story must meet to be done; each one becomes a test.
3. Front end and back end can work in parallel, the front end can mock the API, and integration surprises are fewer.
4. TypeScript strict, a linter (and formatter), tests with one passing test, scripts, Git, CI, environment variables.
5. `VITE_`; at build time; secrets (API keys, passwords), because they end up in the public JavaScript.
6. By type puts all components, hooks and pages in separate folders; by feature keeps each feature's files together, with shared code apart.
7. A layout route renders shared chrome with an `<Outlet />`; a guard route checks a condition and renders the outlet or redirects; `errorElement` shows an error page for 404s and errors in its routes.
8. So the order and dependencies are in one place; the `client` prop lets tests pass a fresh query client.
9. Local UI (form errors), URL (search), server (products), global client (signed-in user), derived (product count), persisted (session in storage).
10. State a user would expect to share, bookmark or keep on refresh: search, filters, page, tab.
11. It's a cached copy of data owned by the server, which can change elsewhere, so it needs caching, refetching and invalidation.
12. The identifier of a piece of server data in the cache; they share one request and one cache entry.
13. How long data counts as fresh before TanStack Query refetches it in the background.
14. Marks matching queries as stale and refetches the ones on screen, so lists show the change.
15. Changing the cache before the server answers, and rolling back on error; for small changes that almost always succeed.
16. The base URL, headers, auth, JSON and error handling are written once and behave the same everywhere.
17. Only when the network fails; a 404 resolves, so check `response.ok` or `response.status`.
18. Clear it, so the next user never sees the previous user's data.
19. Loading, empty, error (with retry), success.
20. Client checks give quick feedback; server checks are the real protection, because the client can be bypassed.
21. Run and test the front end against the agreed contract, in the browser and in tests, including errors and slow responses.
22. The server looks for a file at that path; add a rewrite that answers every path with `index.html`.
23. A hashed name changes whenever the content changes, so an old cached copy is never wrong; `index.html` keeps its name and must point to the newest files.
24. Install, lint, test, build and deploy on every push; preview deployments build every pull request at its own URL for review.
:::

```slide
type: quiz
question: "fetch(\"/api/products/sofa\") gets a 404. What does the promise do?"
options:
  - "It rejects with a 404 error"
  - "It resolves; response.ok is false"
  - "It never settles"
  - "It throws a TypeError"
answer: 1
explain: "fetch only rejects when the network fails. The client checks response.ok and throws an ApiError."
```

```slide
type: quiz
question: "Where should the product search text live?"
options:
  - "In Redux"
  - "In the URL (?q=)"
  - "In localStorage"
  - "In a context"
answer: 1
explain: "Users expect a search to survive a refresh and to be shareable. useSearchParams keeps it in the URL."
```

```slide
type: quiz
question: "After saving a product, the list still shows the old price. What's missing?"
options:
  - "A page reload"
  - "invalidateQueries for the products lists"
  - "A longer staleTime"
  - "Redux"
answer: 1
explain: "The mutation's onSuccess should invalidate productKeys.all so the lists refetch."
```

```slide
type: quiz
question: "The deployed app works, but refreshing /orders shows the host's 404 page. Why?"
options:
  - "The orders API is down"
  - "There's no rewrite rule sending every path to index.html"
  - "React Router doesn't support refresh"
  - "The build is missing OrdersPage"
answer: 1
explain: "Add the host's SPA rule: _redirects, vercel.json, 404.html on GitHub Pages, or try_files in nginx."
```

```slide
type: recap
items:
  - "Plan: stories, routes, components, state map, API contract"
  - "Set up lint, tests, CI and env variables on day one"
  - "Folders by feature; routes with guards, layouts, error pages"
  - "State in its place; server state in TanStack Query"
  - "One typed API client; four states per screen; MSW mocks"
  - "Build, SPA rewrite, env per environment, deploy from CI"
notes: |
  Next session: React beyond the browser SPA. React Native, server-side rendering, static generation and deployment
  strategies.
```
