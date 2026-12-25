# Course project: ShopLite milestone 6 (React)

At the end of the Bootstrap course ShopLite is 18 HTML pages with TypeScript scripts. Now students rebuild it as one
**React single-page app**: React Router for the pages, Redux Toolkit for the cart and wishlist, RTK Query for the data,
and tests that run in both Vitest and Jest. The shop must keep every feature it has, and its rules (`src/lib/`) carry over
unchanged. The data comes from a pretend API (Mock Service Worker) with the same URLs as the Express API students
build in the Node.js course, so milestone 7 only swaps what answers the requests.

| | |
|---|---|
| Starter | `starter/` (Vite, TypeScript, Vitest and Jest set up; `src/lib/` and its tests; the pretend API; the store with TODOs; one page) |
| Reference build | `reference-m6-react.zip` (milestone 6). `../../shoplite/` has since become milestone 7 (with the API) |
| Milestone 5 snapshot | `../../07-bootstrap/project/reference-m5-bootstrap.zip`, for students who need a fresh start or the HTML to convert |
| Uses | Sessions 1–9: components, props, state, lists, forms, refs, portals, React Router, Redux Toolkit and RTK Query, testing, hooks, performance, context, building and deploying an app |
| Hand-in | A Git repository with `npm run typecheck`, `npm run lint`, `npm test` and `npm run test:jest` passing, a deployed link, and a short `NOTES.md` (what lives where, and one thing you'd change) |

## Brief

Turn every page of milestone 5 into React components and routes. Keep milestone 5's Bootstrap theme, but drop
Bootstrap's JavaScript: menus, drawers, toasts and accordions are React state now. Put the cart and the wishlist in
Redux, saved in `localStorage` and the same in every tab. Load the products and place orders through RTK Query. Test
the rules, the slices, the API and the main flows, with one set of test files that both runners accept.

## Requirements

1. **Setup**: Vite + React 19 + strict TypeScript; `src/lib/` from milestone 5 reused without changing its rules;
   `npm run dev`, `build`, `typecheck`, `lint`, `test` and `test:jest` work.
2. **Routes** (React Router, a data router): home, products, product (`/products/:id`), cart, saved for later, checkout,
   order (`/orders/:id`), about, contact, sign in, register, admin and a 404 page, inside one layout with the navbar and
   footer. `NavLink` marks the current page; an `errorElement` catches crashes; checkout is loaded lazily (its own
   chunk); after each navigation focus moves to `<main>` and the scroll position is restored.
3. **Filters in the address**: search, category, sort and "in stock only" live in `?q=…&category=…&sort=…&stock=1`.
   A filtered list can be bookmarked and shared, Back undoes a change, and the navbar search goes to the list.
4. **Redux Toolkit**: a `cart` slice (add up to 5 of each, change quantity, remove with Undo, clear) and a `wishlist`
   slice, whose reducers call the pure functions in `lib/cart.ts`; typed hooks; memoized selectors (`createSelector`)
   for the cart rows. A listener middleware saves both to `localStorage`; damaged data loads as empty; a change in
   another tab shows up through the `storage` event.
5. **RTK Query**: `getProducts` (validated with `parseProducts`), `getProduct`, `placeOrder`, `getOrder` and
   `sendMessage`. Tags: placing an order refetches the products it changed. Loading and error states everywhere, with
   Try again. Bonus: prefetch a product when the pointer or focus reaches its card.
6. **Pages and components**: milestone 5's look, built from components (`ProductCard`, `Price`, `ProductImage`,
   `Breadcrumb`…). Without Bootstrap's JavaScript: the navbar collapse, the Theme menu (Light, Dark, Auto, saved, no
   flash), the offcanvas filters below `lg` (focus moves in; Escape closes), toasts for Add to cart, an accordion for
   specifications, and a modal for the delivery policy (a native `<dialog>` or a portal).
7. **Checkout**: a controlled form with the delivery, coupon and cash-on-delivery rules shown live in the summary;
   validation with a message per field (`aria-invalid`, `aria-describedby`), focus on the first problem, no focus
   jumps while typing; a pending button; the server's field errors and "sold out" answers shown; on success the cart
   empties and the order page opens (`replace`, so Back doesn't return to a finished checkout).
8. **Tests**: at least 40, in one set of files that pass in **both** Vitest and Jest: the `lib/` rules, the slices
   (including saving and other tabs), RTK Query against the pretend API, and whole-app tests with React Testing Library
   for filters from the address, add to cart, cart Undo, checkout errors and a placed order. Query by role and label.
9. **Accessible and responsive**: keyboard works everywhere, visible focus, icon-only buttons labelled, live regions for
   counts and messages, no sideways scrolling at 320, 375, 768 and 1280 px, contrast as in milestone 5, no console errors.
10. **Deployed**: a static build on Netlify, Vercel or GitHub Pages, with every address served by `index.html`.
11. **Bonus**: the wishlist page with "Move to cart"; the contact form sending JSON; a code-split admin page; a
    `<Suspense>`-based loading state; dark-mode screenshots.

## Steps

1. Copy the starter in, `npm install`, `npm run dev`. Read `src/mocks/handlers.ts`: it's the API you're coding against.
2. Build the layout: `Navbar` and `Footer` from milestone 5's HTML (`class` → `className`, `for` → `htmlFor`, self-closed
   tags), `NavLink`s, the skip link. Add the routes one page at a time, simplest first.
3. Fill in the cart and wishlist reducers until `cartSlice.test.ts` and `wishlistSlice.test.ts` pass; then the
   listener and `syncTabs` in `store.ts`.
4. Add the RTK Query endpoints; build the products page (filters in the address), the product page and the cart.
5. Checkout and the order page; then the Theme menu, the drawer, toasts, accordion and modal.
6. Write the whole-app tests with `test/renderApp.tsx`; run them in both runners; fix what they find.
7. Check every page at four widths, with the keyboard and in dark mode; build, deploy, write `NOTES.md`.

## Checkpoints

| Checkpoint | After | Done when |
|---|---|---|
| A | Session 3 (React Router) | Layout, navbar and footer; every route exists, with home, about, contact and 404 built; filters read from the address |
| B | Session 4 (Redux) | Cart and wishlist slices pass their tests and are saved; RTK Query endpoints; products, product and cart pages work |
| C | Session 5 (Testing) | Whole-app tests for the main flows pass in Vitest and Jest |
| D | Sessions 6–8 (Hooks, Performance, Context) | Checkout and order page; Theme menu as a hook; lazy checkout; drawer, toasts, modal, accordion without Bootstrap's JavaScript |
| Hand-in | Session 9 (Building a React App) | All requirements; deployed; `NOTES.md` |

## Grading rubric (100 points)

| Criterion | Excellent | Points |
|---|---|---|
| Setup and structure | Strict TypeScript, features in folders, `lib/` reused unchanged, all scripts pass, no console errors | 10 |
| Routing | Every page a route in one layout; `NavLink`; params; filters in the address with working Back; 404 and error element; lazy checkout; focus and scroll handled | 15 |
| Redux Toolkit | Slices built on the pure functions; typed hooks; memoized selectors; saved by a listener; damaged storage handled; tabs in sync | 15 |
| RTK Query | All endpoints; validated data; tags that refetch the right things; loading, error and Try again states | 10 |
| Components and UI | Milestone 5's look; reusable components; navbar, theme, drawer, toast, modal and accordion in React | 10 |
| Checkout | Live summary and rules; per-field messages; focus on the first problem; server errors; pending state; cart cleared, `replace` navigation | 10 |
| Tests | 40+ meaningful tests, by role and label, passing in both Vitest and Jest from the same files | 15 |
| Accessible, responsive, deployed | Keyboard, focus, labels, live regions; no sideways scrolling at 320–1280 px; deployed with deep links working | 15 |

## For the instructor

- The reference build passes 77 tests in both Vitest and Jest (33 for `lib/`, 9 for the slices, 7 for the API, 9 for
  checkout, 19 whole-app), typecheck and oxlint with no warnings, a 23-step browser flow in Chrome, and a no-sideways-
  scrolling check on 12 pages at 320, 375, 768 and 1280 px. The starter typechecks, builds, and runs 42 tests, 6 of
  them failing on purpose until checkpoint B.
- Things the reference build ran into, worth warning students about:
  - **Focus jumping while typing.** An effect that focuses "the first field with an error" whenever `errors` changes
    also runs when typing clears an error, and focus leaps to the next field. Focus in the submit handler instead,
    after `flushSync(() => setErrors(found))`.
  - **One test file, two runners.** Use the globals (`describe`, `it`, `expect`, `beforeAll`) and avoid `vi.fn` /
    `jest.fn`. jest-dom has a different entry point per runner (`@testing-library/jest-dom/vitest` and
    `@testing-library/jest-dom`), so each runner has its own setup file.
  - **Jest and ESM packages.** React Router 8 and MSW ship ES modules only: list them (and `@remix-run`) in
    `transformIgnorePatterns`, and replace `import.meta` with a small Babel plugin (`test/babel-import-meta.cjs`).
    `import.meta.env` doesn't exist in Jest either: read settings in one module (`src/app/env.ts`) with defaults.
  - **`FormData` in Jest.** `jest-fixed-jsdom` swaps in Node's `FormData`, which React can't build from a `<form>`
    ("FormData constructor: Argument 1 could not be converted"). `test/jest-environment.cjs` adds Node's `fetch` but keeps
    jsdom's `FormData`. jsdom also has no `window.scrollTo` (used by `<ScrollRestoration>`): stub it in setup.
  - **Relative URLs outside the browser.** `fetchBaseQuery({ baseUrl: "/api" })` works in the browser but not in Node;
    `new URL(API_URL, window.location.origin).href` works in both.
  - **A number box for the cart quantity.** While someone clears it to type a new number, the value is empty; a
    controlled input either snaps back or accepts nonsense. A select of 1 to the maximum avoids the problem.
  - **The visually hidden labels in `.table-responsive`** scrolled the cart sideways on phones, as in milestone 5:
    `position-relative` on the wrapper.
  - **Two service workers can't share a scope**: milestone 5's offline worker would fight MSW's. The reference build
    drops it for now.
  - **The shared chunk's name.** Without a vendor group, Rolldown named the shared chunk after a small component
    (`Breadcrumb-….js`, 209 kB), which confuses students reading the build output. `build.rolldownOptions.output.codeSplitting`
    groups React, Redux and the router into `vendor-….js`.
- Common problems: putting server data (products) in a slice instead of RTK Query; storing the filters in state, so
  Back and bookmarks don't work; one store shared by all tests; `getByTestId` everywhere instead of roles and labels;
  forgetting `key` on the routes' pages that keep state per product (`<BuyBox key={product.id}>`); `class` and `for`
  left in the converted HTML; images with paths relative to the page (`images/…`) that break on `/products/lamp`.
