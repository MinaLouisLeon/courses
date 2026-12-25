---
track: React Track
course: React
courseShort: RE
courseNo: "08"
session: 3
title: React Router
subtitle: Pages, links and URLs in a single-page app, in TypeScript from now on
glyph: "R"
version: "1.0"
objectives:
  - Explain client-side routing and how a single-page app keeps the URL, the history and the screen in step
  - Set up React Router 8 in declarative mode and in data mode, and choose between them
  - Build layouts and nested routes with Outlet, index routes, NavLink and a 404 route
  - Read route parameters and search parameters, and keep filters in the URL
  - Navigate from code with useNavigate and Navigate, guard routes, and pass navigation state
  - Load routes on demand with React.lazy and route lazy(), and load data before rendering with loaders
  - Type components, props, events and router hooks with TypeScript
prerequisites:
  - "Sessions 1 and 2: components, props, state, lists, forms"
  - "Course 06: TypeScript types, interfaces, generics and union types"
  - "Course 02: URLs, links and the browser history"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: a Vite + React + TypeScript project with React Router 8. `npm run dev` opens the example shop; `npm run task <folder>` type-checks and tests a task"
  - "`code/examples/declarative/`: the shop in declarative mode; `code/examples/data-router/`: the same shop in data mode, at /data"
  - "`code/tasks/` and `code/solutions/`: routes and a layout; parameters and nested routes; a guard, a login page and filters in the URL"
  - "`code/assignments/homework-three/`: routes in data mode with loaders, an error element and a lazy route"
outline:
  - Introduction to React Router
  - Basic Routing
  - Nested Routes
  - Route Parameters
  - Programmatic Navigation
  - Code Splitting
flow:
  - "From JavaScript to TypeScript in React"
  - "Client-side routing and React Router 8"
  - "Basic routing: Routes, Route, Link, NavLink, 404; task 01"
  - "Nested routes and layouts; route and search parameters; task 02"
  - "Programmatic navigation and route guards; task 03"
  - "Code splitting; data mode with loaders"
  - "Quiz and homework three"
titleNotes: |
  ShopLite so far is one screen. A shop needs pages: a home page, a product list, a page per product, a cart, an
  account area. This session makes the React version a real single-page app with URLs you can bookmark, share and go
  back through. It's also the first session in TypeScript.
agendaNotes: |
  A short TypeScript warm-up, then six outline topics. Three tasks and a homework, all type-checked and tested.
---

# React Router

A website made of HTML pages gets routing for free: every link loads a new document from the server. A React app is
one HTML page with one JavaScript bundle. To give it pages, something has to watch the URL, decide which components to
show, and change the URL without reloading when the user clicks a link. That's a **router**. React has none built in;
**React Router** is the most widely used one, and the one this course uses. From this session on, the code is
**TypeScript**.

::: ar
موقع HTML عادي يحصل على التوجيه مجاناً: كل رابط يحمّل صفحة جديدة من السيرفر. تطبيق React صفحة HTML واحدة وملف JavaScript واحد، فنحتاج شيئاً يراقب الـ URL ويقرر أي components تُعرض ويغيّر الـ URL بدون إعادة تحميل. هذا هو الـ router، وأشهره React Router. ومن هذه السيشن يصبح الكود بـ TypeScript.
:::

```slide
type: section
title: Introduction to React Router
subtitle: Client-side routing, and React Router 8
```

## Introduction to React Router

### React with TypeScript

Course 06 covered TypeScript itself. In React, almost everything you write is an ordinary function, so TypeScript
fits naturally. Files that contain JSX end in **`.tsx`**; files without JSX stay **`.ts`**. Vite's `react-ts` template
sets up the compiler options; the important ones are `"jsx": "react-jsx"` and `"strict": true`.

| What | How to type it | Example |
|---|---|---|
| Props | An `interface` (or `type`) for the props object | `function Price({ price, was }: PriceProps)` |
| Optional props and defaults | `?` in the type, a default in the destructuring | `{ size = "md" }: { size?: "sm" \| "md" }` |
| Children | `ReactNode` | `{ children }: { children: ReactNode }` |
| State | Inferred from the initial value; give a type when it can't be | `useState<string \| null>(null)` |
| Events | React's event types, by element | `(e: FormEvent<HTMLFormElement>)`, `ChangeEvent<HTMLInputElement>` |
| Refs | The element type, starting at `null` | `useRef<HTMLInputElement>(null)` |
| Return type | Usually inferred (`JSX.Element`, or `ReactNode` when it can be `null`) | No annotation needed |

```tsx
import type { ReactNode } from "react";

interface PanelProps {
  title: string;
  tone?: "info" | "warning"; // a union of literal types: only these two strings compile
  children: ReactNode;
}

export function Panel({ title, tone = "info", children }: PanelProps) {
  return (
    <section className={`panel panel--${tone}`} aria-label={title}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

Two habits help. **Import types with `import type`** (the project's `verbatimModuleSyntax` option requires it, and it
makes clear what disappears at build time). And **don't annotate what TypeScript already knows**: `useState(0)` is a
`number` state without help. Each task now runs `tsc` before its tests, so a type error fails the task just like a
failing test.

### What a router does

A **single-page app** (SPA) loads one HTML page. After that, a client-side router:

1. **Reads the URL** (`/products/lamp`) and matches it against a list of routes.
2. **Renders the matching components** (the product page, inside the shared layout).
3. **Intercepts link clicks**: instead of letting the browser load a new document, it calls `history.pushState()` to
   change the address bar, then renders the new route. Nothing reloads, so state outside the page (the cart, the
   header) survives.
4. **Listens for Back and Forward** (the `popstate` event) and renders whatever URL the browser returns to.

The result feels like a website: every screen has a URL that can be bookmarked, shared, reloaded and reached with the
Back button. It also needs one thing from the server: every path (`/products/lamp`, `/account/orders`) must return the
same `index.html`, so the router can take over. Vite's dev server does that automatically; on a static host you
configure a "SPA fallback" (Netlify's `_redirects`, Vercel's rewrites, an nginx `try_files`).

```slide
type: diagram
title: Client-side routing
steps:
  - caption: "A click on a **Link**: no request for a new page."
    nodes:
      - { id: l, label: "<Link to=\"/cart\">", x: 0.6, y: 1.4, w: 3.0, h: 0.9, style: accent }
      - { id: h, label: "history.pushState(\"/cart\")", x: 4.4, y: 1.4, w: 3.6, h: 0.9, style: mist }
      - { id: r, label: "Router matches /cart", x: 8.8, y: 1.4, w: 3.0, h: 0.9, style: teal }
    edges:
      - [l, h]
      - [h, r]
  - caption: "The router renders the matching route; the layout and its state **stay**."
    nodes:
      - { id: r2, label: "Router", x: 4.8, y: 0.2, w: 2.8, h: 0.8, style: teal }
      - { id: lay, label: "Layout (header, nav)", x: 4.2, y: 1.5, w: 4.0, h: 0.8, style: mist }
      - { id: p, label: "<Outlet /> → CartPage", x: 4.2, y: 2.8, w: 4.0, h: 0.8, style: accent }
    edges:
      - [r2, lay]
      - [lay, p]
  - caption: "**Back** fires popstate; the router renders the previous URL."
    nodes:
      - { id: b, label: "Back button", x: 0.6, y: 1.4, w: 3.0, h: 0.9, style: accent }
      - { id: ps, label: "popstate → /products", x: 4.4, y: 1.4, w: 3.6, h: 0.9, style: mist }
      - { id: pp, label: "ProductsPage", x: 8.8, y: 1.4, w: 3.0, h: 0.9, style: teal }
    edges:
      - [b, ps]
      - [ps, pp]
notes: |
  Open the Network panel in the example shop and click around: no document requests after the first load. Then press
  Reload on /products/lamp: Vite serves index.html, and the router renders the product page.
```

### React Router 8

React Router 8 (June 2026) is one package, **`react-router`**, with three ways to use it:

| Mode | Set up with | You get | Use it when |
|---|---|---|---|
| **Declarative** | `<BrowserRouter>` + `<Routes>` + `<Route>` | Matching, links, parameters, navigation | Simple apps; adding routing to an existing app |
| **Data** | `createBrowserRouter([...])` + `<RouterProvider>` | All of the above, plus loaders, actions, error elements, pending states, lazy routes | Most new single-page apps |
| **Framework** | The React Router Vite plugin, a `routes.ts` file | All of the above, plus file-based route modules, server rendering, type generation | Full-stack apps (the successor to Remix) |

This session teaches declarative mode first, because it shows the ideas with the least setup, then data mode. The
hooks (`useParams`, `useNavigate`, `useSearchParams`…) and components (`Link`, `NavLink`, `Outlet`) are the same in
all three modes. Framework mode is a full-stack topic and appears with Next.js in Session 11.

```bash
npm install react-router
```

Everything is imported from `"react-router"`. React Router 8 requires React 19.2.7 or later and Node 22.22 or later,
and ships only as an ES module.

::: deprecated `react-router-dom` and the v5 API → `react-router` with `Routes` and `element`
#### What it is
Until v7, web apps installed **`react-router-dom`**, and React Router v5 (2019–2021) had a different API:

```jsx
import { BrowserRouter, Switch, Route, Redirect } from "react-router-dom";

<Switch>
  <Route exact path="/" component={Home} />
  <Route path="/products/:id" render={(props) => <Product {...props} />} />
  <Redirect from="/shop" to="/products" />
</Switch>
```

#### Why it's deprecated
v5 matched routes in order (so `exact` and route order mattered), passed `match`, `location` and `history` props in
three different ways (`component`, `render`, `children`), and nested routes had to be rebuilt inside each component.
v6 (2021) replaced `<Switch>` with `<Routes>`, which picks the **best** match, used `element={<Home />}`, and allowed
nested route definitions with `<Outlet>`. v7 merged `react-router-dom` into `react-router`, and **v8 removed
`react-router-dom` completely**.

#### What replaced it
`<Routes>` and `<Route path element>`; `<Navigate>` instead of `<Redirect>`; hooks instead of route props; and one
import: `import { ... } from "react-router"` (the DOM-only `RouterProvider` also comes from `"react-router/dom"`).

#### When you'll still see it
In most React code written before 2025, and in many tutorials. Upgrading from v6 or v7 is mostly changing the import;
upgrading from v5 means rewriting the route definitions.
:::

::: ar
مع TypeScript: الملفات التي فيها JSX امتدادها .tsx. نكتب interface للـ props، و ReactNode للـ children، ونعطي useState نوعاً فقط إذا لم يستطع استنتاجه، ونستخدم أنواع الأحداث مثل FormEvent و ChangeEvent، و useRef<HTMLInputElement>(null). كل task الآن تشغّل tsc قبل الاختبارات.
الـ router في تطبيق الصفحة الواحدة يقرأ الـ URL ويعرض الـ route المطابق، ويعترض الضغط على الروابط ويغيّر العنوان بـ history.pushState بدون إعادة تحميل، ويستمع لزر الرجوع. يحتاج السيرفر أن يعيد index.html لكل المسارات.
React Router 8 حزمة واحدة react-router بثلاثة أنماط: declarative و data و framework. حزمة react-router-dom وواجهة v5 (Switch و component و Redirect) قديمة.
:::

```slide
type: code
title: Props, state and events in TypeScript
lang: tsx
file: examples/declarative/pages/LoginPage.tsx
steps:
  - caption: "**Props**: an interface; **children**: ReactNode."
    code: |
      import type { ReactNode } from "react";

      interface PanelProps {
        title: string;
        tone?: "info" | "warning";
        children: ReactNode;
      }

      export function Panel({ title, tone = "info", children }: PanelProps) { … }
  - caption: "**State**: inferred, or given when the initial value can't tell."
    code: |
      const [name, setName] = useState("");                 // string
      const [user, setUser] = useState<string | null>(null);  // string | null
  - caption: "**Events** and **refs**: React's types, by element."
    code: |
      function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
      }
      const inputRef = useRef<HTMLInputElement>(null);
notes: |
  Hover over setName or event in the editor to show the inferred types. Then pass a number as title to Panel and show
  the error appearing before the code ever runs.
```

```slide
type: cards
title: "React Router 8: three modes"
cards:
  - title: "Declarative"
    text: "<BrowserRouter>, <Routes>, <Route>. Matching, links, params."
    icon: "A"
  - title: "Data"
    text: "createBrowserRouter + RouterProvider. Adds loaders, errors, lazy."
    icon: "B"
    color: teal
  - title: "Framework"
    text: "Vite plugin, route modules, server rendering."
    icon: "↑"
    color: mist
  - title: "One package"
    text: "npm install react-router; import from \"react-router\"."
    icon: "✓"
notes: |
  The hooks and components are the same in every mode; only the setup and the data features differ.
```

```slide
type: section
title: Basic Routing
subtitle: Routes, Route, Link, NavLink and a 404 page
```

## Basic Routing

### The router and the routes

In declarative mode, three pieces work together:

- **`<BrowserRouter>`** wraps the app once. It connects React Router to the browser's address bar and history.
- **`<Routes>`** looks at the current URL and renders the **one** best-matching `<Route>`.
- **`<Route path="…" element={…} />`** pairs a path with the element to render.

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
```

Matching is by **specificity**, not by order: `/products/new` beats `/products/:productId`, and `*` only matches when
nothing else does. Paths ignore a trailing slash and are case-insensitive by default. The `!` after
`getElementById("root")` tells TypeScript the element exists (it returns `HTMLElement | null`).

### Links

A plain `<a href="/cart">` would make the browser load a new document, throwing away all of React's state. **`<Link>`**
renders a real `<a>` (so it can be opened in a new tab, copied and read by screen readers) but handles the click
itself:

```tsx
<Link to="/cart">Cart</Link>
<Link to={`/products/${product.id}`}>{product.name}</Link>
<Link to="/products?category=Audio&sort=price-asc">Audio, cheapest first</Link>
<Link to="/cart" replace>Cart</Link>      {/* replace the current history entry instead of adding one */}
```

**`<NavLink>`** is a `Link` that knows whether it's **active**: when its route matches, it gets `class="active"` and
`aria-current="page"`, so you can style the current page in a menu and screen readers announce it. Because `/` is a
prefix of every path, a "Home" link needs **`end`** to be active only on `/` itself. `className`, `style` and the
children can also be functions of `{ isActive, isPending }`:

```tsx
<nav aria-label="Main">
  <NavLink to="/" end>Home</NavLink>
  <NavLink to="/products">Products</NavLink>
  <NavLink to="/cart" className={({ isActive }) => (isActive ? "tab tab--on" : "tab")}>Cart</NavLink>
</nav>
```

### Layout routes and the 404 page

Most pages share a header and a footer. A **layout route** is a `<Route>` with an `element` but **no path**: it
matches whenever one of its children matches, and renders its child with **`<Outlet />`**:

```tsx
<Routes>
  <Route element={<Layout />}>
    <Route index element={<HomePage />} />
    <Route path="products" element={<ProductsPage />} />
    <Route path="cart" element={<CartPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>

function Layout() {
  return (
    <>
      <header>…the NavLinks…</header>
      <main><Outlet /></main>
    </>
  );
}
```

An **index route** (`index` instead of `path`) is the child shown at the parent's own URL; here, the home page at `/`.
Child paths without a leading `/` are **relative** to the parent. The catch-all `path="*"` renders a 404 page for any
unknown address; `useLocation().pathname` tells it which address was asked for.

When a link moves from `/` to `/products`, React keeps the `Layout` mounted (the same `<header>` element stays in the
DOM) and only replaces what the `Outlet` shows. Task 01's last test checks exactly that.

### Testing routes

Tests can't use the address bar, so they wrap the routes in a **`<MemoryRouter>`**, which keeps its history in memory
and starts at any URL:

```tsx
render(
  <MemoryRouter initialEntries={["/cart"]}>
    <AppRoutes />
  </MemoryRouter>,
);
expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Your cart");
```

That's why the tasks export an `AppRoutes` component (the `<Routes>`) separately from the router: the app wraps it in
`BrowserRouter`, and the test in `MemoryRouter`. (`HashRouter`, which keeps the path after a `#`, is only for hosts
that can't serve `index.html` for every path.)

::: ar
في النمط الـ declarative: BrowserRouter يغلّف التطبيق مرة واحدة، و Routes يختار أفضل Route مطابق للـ URL، و Route يربط path بالعنصر. المطابقة حسب الدقة وليس الترتيب، و path="*" لصفحة 404.
Link يرسم <a> حقيقياً لكنه يغيّر الصفحة بدون إعادة تحميل. NavLink يضيف class="active" و aria-current="page" للرابط الحالي، و end يجعل رابط Home نشطاً على / فقط.
الـ layout route بدون path يعرض الأبناء داخل <Outlet />، والـ index route هو الابن الافتراضي. في الاختبارات نستخدم MemoryRouter مع initialEntries.
:::

```slide
type: code
title: Basic routing
lang: tsx
file: examples/declarative/App.tsx
steps:
  - caption: "**BrowserRouter** once; **Routes** picks the best **Route**."
    code: |
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
  - caption: "A **layout route**: no path, children render in its **Outlet**."
    code: |
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
  - caption: "**Link** and **NavLink** (with **end** for Home), and the **Outlet**."
    code: |
      function Layout() {
        return (
          <>
            <header>
              <nav aria-label="Main">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/products">Products</NavLink>
              </nav>
            </header>
            <main><Outlet /></main>
          </>
        );
      }
notes: |
  In the example shop, inspect a NavLink: class="active" and aria-current="page" move as you click. Remove end from
  Home and show that it stays highlighted everywhere.
```

```slide
type: compare
title: "<a href> or <Link to>?"
left:
  label: "<a href=\"/cart\">"
  color: danger
  title: A full page load
  items:
    - "The browser requests a new document"
    - "All React state is lost"
    - "Only for links that leave the app"
right:
  label: "<Link to=\"/cart\">"
  color: teal
  title: Client-side navigation
  items:
    - "Still a real <a>: new tab, copy link"
    - "pushState, then render the new route"
    - "The layout and its state stay"
notes: |
  The example shop's footer uses a plain <a> to switch between the declarative app and the data app on purpose: they
  are two different React apps, so a full load is what we want.
```

```slide
type: lab
label: Task
title: "Task 01: routes and a layout"
goal: Three pages, a shared layout and a 404 route.
tasks:
  - "Open `code/tasks/01-routes/`"
  - "Layout: header with a Main nav of three NavLinks, main with an Outlet"
  - "Home must be current only on /"
  - "AppRoutes: a layout route, an index route, products, cart"
  - "A catch-all route for NotFoundPage"
starter: code/tasks/01-routes/
done:
  - "npm run task tasks/01-routes: type check, then 5 tests pass"
notes: |
  The tests use MemoryRouter. The last one checks that the <header> element is the same object before and after a
  click: the layout stays mounted. Solution in code/solutions/01-routes/.
```

::: task Task 01: Routes and a layout
In `code/tasks/01-routes/`, write `Layout` (a `<header>` with a `<nav aria-label="Main">` of three `NavLink`s, Home,
Products and Cart, and a `<main>` with an `<Outlet />`; Home is current only on `/`) and `AppRoutes` (a layout route
rendering `Layout`, with an index route for `HomePage`, `products`, `cart` and a catch-all for `NotFoundPage`). The
pages are given in `pages.tsx`.
:::

::: solution
```tsx
// Layout.tsx
import { NavLink, Outlet } from "react-router";

export function Layout() {
  return (
    <>
      <header>
        <nav aria-label="Main">
          <NavLink to="/" end>Home</NavLink> <NavLink to="/products">Products</NavLink> <NavLink to="/cart">Cart</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

// AppRoutes.tsx
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
```

Without `end`, the Home link would have `aria-current="page"` on every page, because `/` is a prefix of every path.
:::

```slide
type: section
title: Nested Routes
subtitle: Layouts inside layouts, index routes and relative links
```

## Nested Routes

URLs are naturally hierarchical: `/account`, `/account/orders`, `/account/orders/104512`, `/account/profile`. On
screen, the account pages share a heading and a sub-menu, and only the part below changes. **Nested routes** express
both at once: the route tree mirrors the URL and the layout.

```tsx
<Route path="account" element={<AccountLayout />}>
  <Route index element={<AccountHome />} />            {/* /account */}
  <Route path="orders" element={<OrdersPage />} />      {/* /account/orders */}
  <Route path="orders/:orderId" element={<OrderPage />} /> {/* /account/orders/104512 */}
  <Route path="profile" element={<ProfilePage />} />    {/* /account/profile */}
</Route>
```

`AccountLayout` renders the shared part and an `<Outlet />`. At `/account/orders`, React Router renders the whole
chain of matching routes, from the outside in: `Layout` → `AccountLayout` → `OrdersPage`. Each layer only knows about
its own `Outlet`.

```tsx
export function AccountLayout() {
  return (
    <>
      <h1>My account</h1>
      <nav aria-label="Account">
        <NavLink to="orders">Orders</NavLink>     {/* relative: /account/orders */}
        <NavLink to="profile">Profile</NavLink>
      </nav>
      <Outlet />
    </>
  );
}
```

Details worth knowing:

- **Index routes** render at the parent's own URL. Without one, `/account` would show the layout with an empty
  `Outlet`.
- **Relative links**: inside a route, `to="orders"` is relative to that route's path, and `to=".."` goes up one route
  (from an order back to the list). Links starting with `/` are absolute.
- **Pathless layout routes** (like the main `Layout`) group routes under a layout without adding to the URL.
- **`useOutletContext`** passes a value from a layout to whatever its `Outlet` renders:
  `<Outlet context={user} />` in the layout, `useOutletContext<User>()` in the child.
- Each nested level can have its own `NavLink`s; they're active when the URL is inside their path, so "Orders" stays
  highlighted on `/account/orders/104512` too.

```slide
type: diagram
title: Nested routes render a chain of layouts
steps:
  - caption: "The URL **/account/orders/104512** matches three routes."
    nodes:
      - { id: u, label: "/account/orders/104512", x: 4.1, y: 0.2, w: 4.2, h: 0.8, style: mist }
      - { id: a, label: "Layout (no path)", x: 0.5, y: 2.0, w: 3.4, h: 0.9, style: accent }
      - { id: b, label: "account → AccountLayout", x: 4.4, y: 2.0, w: 3.6, h: 0.9, style: accent }
      - { id: c, label: "orders/:orderId → OrderPage", x: 8.5, y: 2.0, w: 3.6, h: 0.9, style: teal }
    edges:
      - [u, a]
      - [u, b]
      - [u, c]
  - caption: "Each layout renders the next one in its **Outlet**."
    nodes:
      - { id: l, label: "Layout: header + <Outlet />", x: 3.6, y: 0.2, w: 5.2, h: 0.8, style: accent }
      - { id: al, label: "AccountLayout: h1 + sub-nav + <Outlet />", x: 3.2, y: 1.5, w: 6.0, h: 0.8, style: accent }
      - { id: op, label: "OrderPage: Order #104512", x: 3.6, y: 2.8, w: 5.2, h: 0.8, style: teal }
    edges:
      - [l, al]
      - [al, op]
notes: |
  Click between Orders and Profile in the example: the header and the "My account" heading don't re-render from
  scratch; only the innermost Outlet changes.
```

```slide
type: code
title: Nested routes
lang: tsx
file: examples/declarative/pages/account.tsx
steps:
  - caption: "Child routes inside the **account** route; an **index** route for /account."
    code: |
      <Route path="account" element={<AccountLayout />}>
        <Route index element={<AccountHome />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="orders/:orderId" element={<OrderPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
  - caption: "The parent renders the shared part and an **Outlet**."
    code: |
      export function AccountLayout() {
        return (
          <>
            <h1>My account</h1>
            <nav aria-label="Account">
              <NavLink to="orders">Orders</NavLink>
              <NavLink to="profile">Profile</NavLink>
            </nav>
            <Outlet />
          </>
        );
      }
  - caption: "**Relative links**: an id inside orders, and **..** to go up."
    code: |
      <Link to={order.id}>Order #{order.id}</Link>   {/* /account/orders/104512 */}
      <Link to="..">Back to orders</Link>            {/* /account/orders */}
notes: |
  Relative links make a section portable: the account routes could move to /me without changing these links.
```

::: ar
الـ nested routes تجعل شجرة الـ routes مثل شكل الـ URL وشكل الصفحة: route الحساب له أبناء orders و profile، والـ AccountLayout يعرض الجزء المشترك و <Outlet /> للابن الحالي.
عند /account/orders/104512 تُعرض سلسلة: Layout ثم AccountLayout ثم OrderPage، وكل طبقة تعرف الـ Outlet الخاص بها فقط.
الـ index route يظهر على عنوان الأب نفسه. الروابط بدون / نسبية للـ route الحالي، و ".." تصعد خطوة. و useOutletContext يمرر قيمة من الـ layout إلى الابن.
:::

```slide
type: section
title: Route Parameters
subtitle: Dynamic segments with useParams, and search parameters with useSearchParams
```

## Route Parameters

### Dynamic segments

ShopLite can't have a route per product. A **dynamic segment**, written with a colon, matches any value in that
position and makes it available as a **route parameter**:

```tsx
<Route path="products/:productId" element={<ProductPage />} />

function ProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return <h1>Product not found</h1>;
  return <h1>{product.name}</h1>;
}
```

Parameters are always **strings** (convert with `Number()` when you need a number) and can be `undefined` in the type,
because the same component could be rendered by a route without that parameter. Always handle the "not found" case: a
user can type any URL. Other forms:

| Path | Matches | `useParams()` |
|---|---|---|
| `products/:productId` | `/products/lamp` | `{ productId: "lamp" }` |
| `shops/:shopId/products/:productId` | `/shops/alex/products/lamp` | `{ shopId: "alex", productId: "lamp" }` |
| `:lang?/products` | `/products` and `/ar/products` | `{ lang: "ar" }` or `{}` |
| `files/*` | `/files/docs/guide.pdf` | `{ "*": "docs/guide.pdf" }` |

When the parameter changes but the route stays the same (from `/products/lamp` to `/products/mouse`), React **reuses
the same component instance**: its state isn't reset. If it should be, give the page a key:
`<ProductPage key={productId} />`, the key trick from Session 2.

### Search parameters

The part after `?` holds **search parameters** (query strings): `/products?category=Audio&sort=price-asc`. They're the
right place for **filters, sorting, search terms and page numbers**, because then the view can be bookmarked, shared,
reloaded and reached with Back. `useSearchParams` works like `useState`, but the state lives in the URL:

```tsx
const [searchParams, setSearchParams] = useSearchParams();
const category = searchParams.get("category") ?? "";        // string | null → string
const sort = searchParams.get("sort") ?? "featured";

function update(name: string, value: string) {
  const next = new URLSearchParams(searchParams);  // copy: don't mutate the current one
  if (value) next.set(name, value);
  else next.delete(name);                          // keep the URL tidy: no ?category=
  setSearchParams(next);                           // navigates to the new URL
}
```

The value is a standard `URLSearchParams` object, so `get`, `getAll`, `has`, `set` and `delete` all work. Don't copy
search parameters into `useState`: the URL is the single source of truth, and the filtered list is derived from it on
every render. Each `setSearchParams` call adds a history entry; pass `{ replace: true }` for changes that shouldn't
(like typing in a search box).

| Put it in… | When | ShopLite example |
|---|---|---|
| The path (`:param`) | It identifies **which** resource | `/products/lamp`, `/account/orders/104512` |
| Search parameters | It describes **how** to show it | `?category=Audio&sort=price-asc&page=2` |
| Navigation state | Short-lived data that shouldn't be in the URL | "Added Lamp to your cart" after a redirect |
| Component state | It doesn't matter after a reload | Whether a dropdown is open |

::: ar
الـ dynamic segment مثل products/:productId يطابق أي قيمة، ونقرأها بـ useParams. القيم دائماً نصوص، وقد تكون undefined، ويجب التعامل مع حالة "غير موجود".
عند تغيّر الـ parameter مع بقاء نفس الـ route يُعاد استخدام نفس الـ component فلا يتصفّر الـ state، والحل key={productId}.
الـ search parameters بعد ? مكانها الفلاتر والترتيب والبحث ورقم الصفحة، لأن العرض يصبح قابلاً للحفظ والمشاركة والرجوع. useSearchParams مثل useState لكن الـ state في الـ URL، فلا ننسخها في useState.
:::

```slide
type: code
title: Route and search parameters
lang: tsx
file: examples/declarative/pages/ProductsPage.tsx
steps:
  - caption: "A **dynamic segment**, read with **useParams**."
    code: |
      <Route path="products/:productId" element={<ProductPage />} />

      const { productId } = useParams<{ productId: string }>();
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return <h1>Product not found</h1>;
  - caption: "**useSearchParams**: state that lives in the URL."
    code: |
      const [searchParams, setSearchParams] = useSearchParams();
      const category = searchParams.get("category") ?? "";
      const sort = searchParams.get("sort") ?? "featured";
  - caption: "Update **a copy**, remove empty values, then set it."
    code: |
      function update(name: string, value: string) {
        const next = new URLSearchParams(searchParams);
        if (value) next.set(name, value);
        else next.delete(name);
        setSearchParams(next);
      }
  - caption: "The list is **derived** from the URL on every render."
    code: |
      const visible = PRODUCTS
        .filter((p) => !category || p.category === category)
        .toSorted(SORTERS[sort]);
notes: |
  In the example, choose Audio and "low to high", copy the URL, open it in a new tab: the same view. Press Back: the
  previous filter returns. None of that works with useState.
```

```slide
type: cards
title: Where does this value belong?
cards:
  - title: "The path"
    text: "Which resource: /products/lamp"
    icon: "→"
  - title: "Search params"
    text: "How to show it: ?category=Audio&sort=price-asc"
    icon: "?"
    color: teal
  - title: "Navigation state"
    text: "Short-lived: \"Added Lamp to your cart\""
    icon: "○"
    color: mist
  - title: "Component state"
    text: "Lost on reload is fine: an open dropdown"
    icon: "◐"
notes: |
  A good test: if a colleague opens the link you sent, should they see the same thing? If yes, it belongs in the URL.
```

```slide
type: lab
label: Task
title: "Task 02: parameters and nested routes"
goal: A page per product, and an account section with nested pages.
tasks:
  - "Open `code/tasks/02-params-nested/`"
  - "ProductPage: read productId, show the product or Product not found"
  - "AccountLayout: heading, Account nav, Outlet"
  - "OrderPage: read orderId, show the order or No order #…"
  - "AppRoutes: products/:productId and the nested account routes"
starter: code/tasks/02-params-nested/
done:
  - "npm run task tasks/02-params-nested: type check, then 6 tests pass"
notes: |
  One test clicks Orders then Profile and checks that "My account" stays while the nested page changes.
  Solution in code/solutions/02-params-nested/.
```

::: task Task 02: Route parameters and nested routes
In `code/tasks/02-params-nested/`, write `ProductPage` (reads `productId` with `useParams`; shows the product's name,
price and a link back, or "Product not found" and "We don't sell “…”."), `AccountLayout` (a heading, an Account
navigation with Orders and Profile, and an `Outlet`), `OrderPage` (reads `orderId`; shows the order or "No order
#…") and `AppRoutes` (`products`, `products/:productId`, and an `account` route with nested index, `orders`,
`orders/:orderId` and `profile` routes).
:::

::: solution
```tsx
// ProductPage.tsx
export function ProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const product = PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    return (
      <>
        <h1>Product not found</h1>
        <p>We don't sell “{productId}”.</p>
        <Link to="/products">Back to products</Link>
      </>
    );
  }
  return (
    <>
      <h1>{product.name}</h1>
      <p className="price">{formatEGP(product.price)}</p>
      <Link to="/products">Back to products</Link>
    </>
  );
}

// account.tsx
export function AccountLayout() {
  return (
    <>
      <h1>My account</h1>
      <nav aria-label="Account">
        <NavLink to="/account/orders">Orders</NavLink> <NavLink to="/account/profile">Profile</NavLink>
      </nav>
      <Outlet />
    </>
  );
}

export function OrderPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const order = ORDERS.find((o) => o.id === orderId);
  if (!order) return <p>No order #{orderId}.</p>;
  return (
    <section aria-label={`Order ${order.id}`}>
      <h2>Order #{order.id}</h2>
      <p>{order.status} · {formatEGP(order.total)}</p>
    </section>
  );
}

// AppRoutes.tsx
<Routes>
  <Route path="products" element={<ProductsPage />} />
  <Route path="products/:productId" element={<ProductPage />} />
  <Route path="account" element={<AccountLayout />}>
    <Route index element={<AccountHome />} />
    <Route path="orders" element={<OrdersPage />} />
    <Route path="orders/:orderId" element={<OrderPage />} />
    <Route path="profile" element={<ProfilePage />} />
  </Route>
</Routes>
```

The `section` with an `aria-label` has the role `region`, which is how the test finds it. Relative links
(`to="orders"`) would work equally well in `AccountLayout`.
:::

```slide
type: section
title: Programmatic Navigation
subtitle: useNavigate, Navigate, route guards and navigation state
```

## Programmatic Navigation

Links cover navigation the user starts by clicking. Sometimes **code** decides where to go: after a form is
submitted, after signing in, when a page needs a signed-in user, or for a Back button.

### `useNavigate`

```tsx
const navigate = useNavigate();

navigate("/cart");                                   // push a new entry
navigate("/account", { replace: true });              // replace the current entry
navigate(-1);                                         // back one entry (like the browser's Back)
navigate("/cart", { state: { added: product.name } }); // with navigation state
navigate("..", { relative: "path" });                 // up one path segment
```

Call `navigate` in **event handlers** and effects, never during rendering. A common pattern is "do something, then
go": submit a form, then `navigate("/checkout/done")`.

**`replace`** matters for flows the user shouldn't return to with Back: after signing in, the login page should be
replaced by the page they wanted, or Back would show the login form again. Redirects (below) always replace.

### `<Navigate>`: redirecting while rendering

When the decision is made **during rendering** ("this page needs a signed-in user"), use the `<Navigate>` component
instead of the hook. Rendering it navigates:

```tsx
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }
  return children;
}

<Route path="account" element={<RequireAuth><AccountLayout /></RequireAuth>}> … </Route>
```

This is a **route guard**. It remembers where the user was going in **navigation state**, and the login page sends them
back after signing in:

```tsx
export function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/account";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    signIn(name);
    navigate(from, { replace: true });
  }
  …
}
```

`useAuth` reads a small **context** (Session 8 explains context; for now it's "the signed-in user, readable from any
component"). A client-side guard is about **user experience only**: anyone can change JavaScript in their browser, so
the server must still check every request for private data.

### `useLocation` and navigation state

`useLocation()` returns the current location: `pathname`, `search`, `hash`, `state` and a `key`. **Navigation state**
is data passed along with a navigation, invisible in the URL. It survives Back and Forward but **not** a new tab or a
shared link, so use it only for extras (where to return to, a "just added" message), never for anything the page needs
to work. Its type is `unknown`, so narrow it, as `LoginPage` does with a cast and `?.`.

```slide
type: code
title: Programmatic navigation
lang: tsx
file: examples/declarative/RequireAuth.tsx
steps:
  - caption: "**useNavigate**: in event handlers, after an action."
    code: |
      const navigate = useNavigate();

      <button onClick={() => navigate("/cart", { state: { added: product.name } })}>Add to cart</button>
      <button onClick={() => navigate(-1)}>← Back</button>
  - caption: "**<Navigate>** redirects during render: a **route guard**."
    code: |
      export function RequireAuth({ children }: { children: ReactNode }) {
        const { user } = useAuth();
        const location = useLocation();
        if (!user) {
          return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
        }
        return children;
      }
  - caption: "After signing in, go **back where they were going**, replacing the login page."
    code: |
      const from = (location.state as { from?: string } | null)?.from ?? "/account";

      function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        signIn(name);
        navigate(from, { replace: true });
      }
notes: |
  In the example shop, signed out, click Account: you land on /login with "Sign in to continue to /account". Sign in,
  then press Back: you go to the page before Account, not to the login form. That's what both replaces achieve.
```

```slide
type: compare
title: "useNavigate or <Navigate>?"
left:
  label: "navigate(\"/cart\")"
  color: accent
  title: The hook
  items:
    - "In event handlers and effects"
    - "After something happens: submit, click"
    - "Push, replace, -1, state"
right:
  label: "<Navigate to=\"/login\" />"
  color: teal
  title: The component
  items:
    - "While rendering"
    - "Redirects and route guards"
    - "Pass replace for redirects"
notes: |
  Calling navigate() in the body of a component is a bug: it changes the URL during rendering. React Router warns
  about it.
```

::: deprecated `useHistory`, `withRouter` and route props → `useNavigate`, `useLocation` and `useParams`
#### What it is
In React Router v5, components navigated through a `history` object, received as a prop or from a hook, and class
components got the router's data from the `withRouter` higher-order component:

```jsx
const history = useHistory();
history.push("/cart");
history.replace("/account");
history.goBack();

export default withRouter(ProductPage); // adds this.props.match, location and history
```

#### Why it's deprecated
`history` exposed the whole history library (with methods that behaved differently between browsers and memory
routers), route props had to be passed down by hand, and `withRouter` had all the problems of HOCs from Session 2:
wrapper components and hidden props.

#### What replaced it
`useNavigate()` returns one function: `navigate("/cart")`, `navigate(to, { replace: true })`, `navigate(-1)`.
`useLocation()`, `useParams()` and `useSearchParams()` give each piece of route data directly. `withRouter` was removed
in v6; class components get router data through a small function wrapper.

#### When you'll still see it
In React Router v5 codebases, which are still common in older company apps, and in class components.
:::

::: ar
عندما يقرر الكود أين نذهب نستخدم useNavigate داخل معالجات الأحداث: navigate("/cart") للإضافة، و { replace: true } للاستبدال، و navigate(-1) للرجوع، و { state } لتمرير بيانات مع التنقل. لا نستدعيه أثناء الـ render.
عندما يكون القرار أثناء الـ render نستخدم المكوّن <Navigate>، وهذا أساس الـ route guard: إذا لم يكن المستخدم مسجلاً نحوّله إلى /login مع حفظ العنوان المطلوب في state، وصفحة الدخول تعيده إليه مع replace.
الـ guard في المتصفح للتجربة فقط، والسيرفر يجب أن يتحقق دائماً. والـ navigation state لا يظهر في الـ URL ولا ينتقل مع رابط مشترك. useHistory و withRouter من v5 قديمة.
:::

```slide
type: lab
label: Task
title: "Task 03: a guard, a login page and filters in the URL"
goal: Programmatic navigation and search parameters.
tasks:
  - "Open `code/tasks/03-navigation/`"
  - "RequireAuth: Navigate to /login, replace, state.from with the query"
  - "LoginPage: sign in, then go to from or /account, replacing"
  - "ProductsPage: category and sort from useSearchParams"
  - "Defaults remove their parameter; the other one stays"
  - "BackButton: navigate(-1)"
starter: code/tasks/03-navigation/
done:
  - "npm run task tasks/03-navigation: type check, then 7 tests pass"
notes: |
  A LocationDisplay in AppRoutes shows the current URL so the tests can check it. One test starts at
  /checkout?step=2 and expects to return there after signing in. Solution in code/solutions/03-navigation/.
```

::: task Task 03: Programmatic navigation, a route guard and search parameters
In `code/tasks/03-navigation/guard.tsx`, write `RequireAuth` (signed out: a `Navigate` to `/login` that replaces the
current entry and stores `from`, the path with its query string, in the state) and `LoginPage` (a form that signs the
user in, then navigates to `from` or `/account`, replacing the login page). In `products.tsx`, write `ProductsPage`,
which reads its category and sort from the URL with `useSearchParams` and writes changes back to it (keeping the other
parameter and removing a parameter set to its default), and `BackButton`.
:::

::: solution
```tsx
// guard.tsx
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  return children;
}

export function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const from = (location.state as { from?: string } | null)?.from ?? "/account";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    signIn(name);
    navigate(from, { replace: true });
  }

  return (
    <form aria-label="Sign in" onSubmit={handleSubmit}>
      <h1>Sign in</h1>
      <label htmlFor="name">Your name</label> <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Sign in</button>
    </form>
  );
}

// products.tsx
export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "";
  const sort = searchParams.get("sort") ?? "featured";

  function update(name: string, value: string, empty: string) {
    const next = new URLSearchParams(searchParams);
    if (value === empty) next.delete(name);
    else next.set(name, value);
    setSearchParams(next);
  }

  const visible = PRODUCTS.filter((p) => !category || p.category === category).toSorted((a, b) =>
    sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : 0,
  );
  // …two labelled selects calling update("category", e.target.value, "") and update("sort", e.target.value, "featured"),
  // and <ul aria-label="Products"> with one <li> per visible product
}

export function BackButton() {
  const navigate = useNavigate();
  return <button type="button" onClick={() => navigate(-1)}>← Back</button>;
}
```

`location.pathname + location.search` keeps `?step=2`. Copying the search parameters with `new URLSearchParams(...)`
keeps the other filter; calling `setSearchParams({ sort })` would drop it.
:::

```slide
type: section
title: Code Splitting
subtitle: Load each route's code when it's needed, and its data before it renders
```

## Code Splitting

### Why split

By default, Vite bundles every component into one JavaScript file. A visitor who only browses products downloads the
code for the admin pages, the checkout and the account area too. **Code splitting** breaks the bundle into chunks that
load on demand. Routes are the natural place to split: each page becomes its own chunk, downloaded the first time it's
visited.

The tool underneath is the **dynamic `import()`**: unlike a static `import` at the top of a file, `import("./Admin.tsx")`
is a function call that returns a promise, and the bundler puts that module (and everything only it uses) in a
separate file.

### `React.lazy` and `Suspense`

```tsx
import { lazy, Suspense } from "react";

const AdminPage = lazy(() => import("./pages/AdminPage.tsx")); // the module must have a default export

<Route
  path="admin"
  element={
    <Suspense fallback={<p role="status">Loading the admin page…</p>}>
      <AdminPage />
    </Suspense>
  }
/>
```

`lazy` takes a function that returns the `import()` promise. The first time `<AdminPage />` renders, React starts the
download and **suspends**: it shows the nearest **`<Suspense>`** boundary's `fallback` until the code arrives, then
renders the page. Later visits use the cached module. Call `lazy` at the **top level** of a module, never inside a
component (that would create a new component type on every render). One `Suspense` can wrap the whole `Outlet` in the
layout so every lazy page shares a fallback.

Run `npm run build` in `code/`: `dist/assets/` contains a separate `AdminPage-….js` file. That chunk is only
requested when `/admin` is visited, which you can see in the Network panel.

### Data mode: `createBrowserRouter`, loaders and lazy routes

In **data mode**, routes are plain objects created once, outside React, and rendered by `<RouterProvider>`. The same
route tree as before:

```tsx
import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p>Loading…</p>,
    children: [
      { index: true, element: <HomePage /> },
      { path: "products", loader: productsLoader, element: <ProductsPage /> },
      { path: "products/:productId", loader: productLoader, element: <ProductPage /> },
      { path: "admin", lazy: async () => ({ Component: (await import("./AdminRoute.tsx")).AdminRoute }) },
    ],
  },
]);

createRoot(root).render(<RouterProvider router={router} />);
```

Knowing every route in advance lets the router do more than declarative mode can:

- **Loaders** fetch a route's data **before** it renders, in parallel for every nested route that matches, so pages
  never show half-empty states. The component reads the result with **`useLoaderData<typeof loader>()`**, fully
  typed from the loader's return type.
- **`errorElement`** replaces the route's element when its loader or rendering throws. A loader can **throw a
  response** (`throw data("Not found", { status: 404 })`); `useRouteError()` and `isRouteErrorResponse()` read it.
  Unknown URLs also land on the root's error element as a 404.
- **`useNavigation()`** reports `"idle"`, `"loading"` or `"submitting"`, for a global loading bar while the next page's
  loaders run.
- **`lazy`** on a route loads the route's module (its `Component`, `loader` and more) in parallel with matching, so code
  splitting needs no `Suspense`.
- **Actions** and `<Form>` handle submissions in the same way loaders handle reads. They appear again with server data
  in Session 9.

```tsx
async function productLoader({ params }: LoaderFunctionArgs) {
  const product = await getProduct(params.productId ?? "");
  if (!product) throw data(`We don't sell “${params.productId}”.`, { status: 404 });
  return { product };
}

function ProductPage() {
  const { product } = useLoaderData<typeof productLoader>(); // product: Product
  return <h1>{product.name}</h1>;
}
```

For data that changes often or is shared between pages, Session 4 adds **RTK Query**, which caches server data; it
works alongside loaders or instead of them. Testing data routes uses **`createMemoryRouter`** with `<RouterProvider>`,
as homework three's tests do.

::: deprecated `react-loadable` → `React.lazy` and route `lazy`
#### What it is
Before React 16.6, code splitting in React apps used the **`react-loadable`** library:

```jsx
const AdminPage = Loadable({
  loader: () => import("./AdminPage"),
  loading: () => <p>Loading…</p>,
});
```

#### Why it's deprecated
React added `React.lazy` and `<Suspense>` in 16.6 (2018), which do the same thing built in, and `react-loadable` is no
longer maintained (its lifecycle methods produce warnings in modern React).

#### What replaced it
`React.lazy` with a `<Suspense>` fallback; in React Router's data and framework modes, the route's `lazy` property,
which loads the code and the data in parallel.

#### When you'll still see it
In React apps created around 2017–2019, especially ones with server rendering, and in older webpack tutorials.
:::

::: ar
الـ code splitting يقسّم الـ bundle إلى أجزاء تُحمّل عند الحاجة، والـ routes أنسب مكان للتقسيم. الأداة هي import() الديناميكي الذي يعيد promise.
React.lazy(() => import("./AdminPage.tsx")) مع <Suspense fallback> يعرض رسالة التحميل حتى يصل الكود. نستدعي lazy في أعلى الملف وليس داخل component.
في نمط الـ data نُنشئ الـ routes ككائنات بـ createBrowserRouter ونعرضها بـ RouterProvider. الـ loader يجلب البيانات قبل العرض ونقرأها بـ useLoaderData، و errorElement يظهر عند الخطأ أو عند رمي 404 بـ data()، و useNavigation لحالة التحميل، و lazy في الـ route يحمّل الكود بدون Suspense. و react-loadable قديمة.
:::

```slide
type: code
title: Code splitting
lang: tsx
file: examples/declarative/App.tsx
steps:
  - caption: "**React.lazy** with a dynamic **import()**, at the top level."
    code: |
      import { lazy, Suspense } from "react";

      const AdminPage = lazy(() => import("./pages/AdminPage.tsx"));
  - caption: "A **Suspense** fallback while the chunk downloads."
    code: |
      <Route
        path="admin"
        element={
          <Suspense fallback={<p role="status">Loading the admin page…</p>}>
            <AdminPage />
          </Suspense>
        }
      />
  - caption: "In data mode: the route's **lazy** property, no Suspense needed."
    code: |
      { path: "admin", lazy: async () => ({ Component: (await import("./AdminRoute.tsx")).AdminRoute }) }
notes: |
  Run npm run build and list dist/assets: AdminPage and AdminRoute are separate files. Then open /admin with the
  Network panel's throttling set to Slow 4G to see the fallback.
```

```slide
type: code
title: "Data mode: loaders and errors"
lang: tsx
file: examples/data-router/router.tsx
steps:
  - caption: "Routes as **objects**, rendered by **RouterProvider**."
    code: |
      const router = createBrowserRouter([
        {
          path: "/",
          element: <Layout />,
          errorElement: <ErrorPage />,
          children: [
            { index: true, element: <HomePage /> },
            { path: "products/:productId", loader: productLoader, element: <ProductPage /> },
          ],
        },
      ]);

      <RouterProvider router={router} />
  - caption: "A **loader** runs before render; **throw a 404** when there's nothing to show."
    code: |
      async function productLoader({ params }: LoaderFunctionArgs) {
        const product = await getProduct(params.productId ?? "");
        if (!product) throw data(`We don't sell “${params.productId}”.`, { status: 404 });
        return { product };
      }
  - caption: "**useLoaderData**, typed from the loader."
    code: |
      const { product } = useLoaderData<typeof productLoader>();
  - caption: "The **error element** reads the thrown response."
    code: |
      const error = useRouteError();
      if (isRouteErrorResponse(error) && error.status === 404) return <h1>Not found</h1>;
      return <h1>Something went wrong</h1>;
notes: |
  Open /data in the example shop. Each page waits 400 ms for its pretend server; the orange bar at the top comes from
  useNavigation. "A missing product" shows the error element inside the layout.
```

```slide
type: compare
title: Declarative or data mode?
left:
  label: "<BrowserRouter>"
  color: accent
  title: Declarative
  items:
    - "Routes as JSX, anywhere in the tree"
    - "Fetch data in components (Sessions 4, 9)"
    - "React.lazy + Suspense for splitting"
right:
  label: "createBrowserRouter"
  color: teal
  title: Data
  items:
    - "Routes as objects, created once"
    - "Loaders, actions, error elements, pending UI"
    - "Route lazy() loads code and data in parallel"
notes: |
  Both are fully supported. ShopLite's React milestone uses data mode, with RTK Query for the cached product data.
```

## Homework Three

Homework three rebuilds part of ShopLite in **data mode**, in `code/assignments/homework-three/routes.tsx`:
`productsLoader` and `productLoader` (the second throws a 404 response for an unknown product), `ProductsPage` and
`ProductPage` reading their loader data, an `ErrorPage` for 404s and other errors, and the `routes` array with a
**lazy** admin route. Seven tests check it with `createMemoryRouter` and `RouterProvider`
(`npm run task assignments/homework-three`).

Rubric (10 points): all tests pass (6); loaders return only what the pages need, and 404s are thrown as responses (2);
`useLoaderData<typeof loader>()` with no `any` (2).

::: mistakes
- Plain `<a href>` for links inside the app: every click reloads the page and loses state.
- Importing from `react-router-dom` in React Router 8 (it no longer exists), or mixing v5 examples (`Switch`,
  `component=`, `exact`) with v8.
- Forgetting `end` on a "Home" `NavLink`, so it's always active.
- A layout component without an `<Outlet />`: the child routes match but nothing appears.
- No index route, so the parent's own URL shows an empty area.
- Leading `/` on nested child paths, which makes them absolute and breaks the nesting.
- No "not found" handling for route parameters or unknown URLs.
- Expecting state to reset when only the parameter changes (use a `key`).
- Copying search parameters into `useState`, or mutating `searchParams` instead of a copy.
- Calling `navigate()` during rendering instead of rendering `<Navigate>`.
- Pushing instead of replacing after login or a redirect, so Back loops.
- Treating a client-side route guard as security.
- Putting data the page needs in navigation state (it's gone in a new tab).
- Calling `React.lazy` inside a component, or a lazy component without a `Suspense` boundary.
- Hosting an SPA without a fallback to `index.html`: reloading `/products/lamp` returns a 404 from the server.
:::

::: discussion
1. List ShopLite's URLs. Which parts are path parameters, and which are search parameters?
2. When would you choose declarative mode over data mode for a new app?
3. Should the cart page's "Added Lamp to your cart" message use navigation state, a search parameter or app state?
4. A product page shows a "quantity" counter. When the user follows a link to another product, should the counter
   reset? How would you make it?
5. Which ShopLite pages are worth splitting into their own chunks, and which aren't worth it?
6. A guard hides the admin pages from signed-out users. What else must be true for the admin data to be safe?
:::

::: quiz
1. In a single-page app, what does a client-side router do when a link is clicked?
2. Why must the server return `index.html` for every path of an SPA?
3. What are React Router 8's three modes?
4. What does `<Routes>` do, and how does it choose a route?
5. Why use `<Link>` instead of `<a href>` for links inside the app?
6. What two things does `NavLink` add for the active link, and what does `end` change?
7. What is a layout route, and how does it render its children?
8. What is an index route?
9. Why do the task tests use `MemoryRouter`?
10. What does `to="orders"` mean inside the `account` route, and what does `to=".."` do?
11. How do you read `:productId` in a component, and what is its type?
12. A user goes from `/products/lamp` to `/products/mouse`. Does the page's state reset? How can you make it?
13. What belongs in search parameters rather than state? Give two examples.
14. Why copy `searchParams` with `new URLSearchParams(...)` before changing it?
15. Name three things you can pass to `navigate()`.
16. When do you use `<Navigate>` instead of `useNavigate()`?
17. Why should a redirect to the login page use `replace`?
18. What is navigation state, and what happens to it in a new tab?
19. What do `React.lazy` and `Suspense` each do?
20. In data mode, what is a loader, and how does a component read its data?
21. How does a loader show a 404 page?
:::

::: answers
1. It prevents the full page load, changes the address bar with `history.pushState()`, and renders the routes that match the new URL.
2. A user can reload or open any URL directly; the server must send the app so the router can render that path.
3. Declarative (`BrowserRouter` + `Routes`), data (`createBrowserRouter` + `RouterProvider`) and framework (the Vite plugin and route modules).
4. It renders the one best-matching `<Route>` for the current URL, chosen by specificity (not by order).
5. A `<Link>` navigates without reloading, so React's state survives; it still renders a real `<a>`.
6. `class="active"` and `aria-current="page"`; `end` makes it active only on an exact match (needed for `/`).
7. A route with an element and no path; it renders the matching child in its `<Outlet />`.
8. A child route with `index` instead of `path`, rendered at the parent's own URL.
9. Tests have no address bar; `MemoryRouter` keeps the history in memory and starts at any URL (`initialEntries`).
10. `/account/orders` (relative to the route); `..` goes up one route.
11. `const { productId } = useParams<{ productId: string }>()`; it's a string (or `undefined` in the type).
12. No: the same component instance is reused. Give it `key={productId}`.
13. Anything the shared link should reproduce: filters, sort order, a search term, a page number.
14. So the current object isn't mutated and the other parameters are kept in the new URL.
15. Any three: a path, `{ replace: true }`, `-1` (or another number), `{ state }`, `{ relative: "path" }`.
16. When the decision is made while rendering, such as a route guard or a redirect; the hook is for event handlers and effects.
17. So the protected page isn't left in the history, and Back doesn't bounce the user back to the login page.
18. Data passed with a navigation, not shown in the URL; a new tab or a shared link doesn't have it.
19. `lazy` loads a component's module on first render with a dynamic `import()`; `Suspense` shows a fallback while it loads.
20. A function that runs before the route renders and returns its data; `useLoaderData<typeof loader>()`.
21. It throws a response, `throw data("…", { status: 404 })`; the route's `errorElement` reads it with `useRouteError()` and `isRouteErrorResponse()`.
:::

```slide
type: quiz
question: "A Home NavLink to \"/\" is highlighted on every page. What's missing?"
options:
  - "replace"
  - "end"
  - "index"
  - "exact"
answer: 1
explain: "\"/\" is a prefix of every path. end makes NavLink active only on an exact match. exact was v5."
```

```slide
type: quiz
question: "Where should ?category=Audio&sort=price-asc live?"
options:
  - "useState"
  - "Navigation state"
  - "useSearchParams (the URL)"
  - "A route parameter"
answer: 2
explain: "Filters belong in the URL so the view can be shared, reloaded and reached with Back."
```

```slide
type: quiz
question: "A guard must send signed-out users to /login. What does it return?"
options:
  - "navigate(\"/login\") in the render"
  - "<Navigate to=\"/login\" replace />"
  - "<Link to=\"/login\" />"
  - "window.location = \"/login\""
answer: 1
explain: "Rendering <Navigate> redirects during render; calling navigate() while rendering is a bug, and window.location reloads the app."
```

```slide
type: quiz
question: "What does a lazy component need around it in declarative mode?"
options:
  - "An ErrorBoundary only"
  - "A <Suspense> boundary with a fallback"
  - "A loader"
  - "Nothing"
answer: 1
explain: "While the chunk downloads the component suspends, and React shows the nearest Suspense fallback."
```

```slide
type: recap
items:
  - "A router maps URLs to components without reloading"
  - "Routes, Route, Link, NavLink (end), a * route for 404"
  - "Layout and nested routes render through Outlet"
  - "useParams for :ids, useSearchParams for filters"
  - "useNavigate in handlers, <Navigate> for guards, replace"
  - "React.lazy + Suspense; data mode: loaders, errors, lazy"
notes: |
  Next session: Redux. The cart moves into a store that every page can read and update, and RTK Query loads the
  products.
```
