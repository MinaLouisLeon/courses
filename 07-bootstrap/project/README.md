# Course project: ShopLite milestone 5 (Bootstrap)

At the end of the TypeScript course ShopLite works and its code is typed, but its interface is milestone 2's
hand-written CSS. Now students rebuild the whole interface with **Bootstrap 5.3**: components, the grid, utilities and
a Sass theme that keeps ShopLite's look. The shop must keep working exactly as before; what changes is the HTML, the
styles, and the class names the TypeScript writes. This is homework four.

| | |
|---|---|
| Starter | `starter/` (package scripts, `scss/main.scss` and `_shoplite.scss` with TODOs, the navbar, the vendor script) |
| Reference build | `reference-m5-bootstrap.zip` in this folder (milestone 5; `../../shoplite/` has moved on to milestone 6) |
| Milestone 4 snapshot | `../../06-typescript/project/reference-m4-ts.zip`, for students who need a fresh start |
| Uses | Sessions 1–4: setup with npm and Sass, the grid, content and forms, components, utilities, icons, cards, modals, navbars, breadcrumbs, accordions, offcanvas, toasts, theming, accessibility, responsive design |
| Hand-in | A zip or a Git repository of the site, with `npm run build`, `npm test` and `npm run validate` passing, plus screenshots of three pages at 375px and 1280px |

## Brief

Install Bootstrap with npm and compile it from Sass with ShopLite's theme. Replace the hand-written header, menu and
page styles with Bootstrap, page by page. Keep only the custom CSS Bootstrap can't provide. Update the TypeScript where
it builds HTML, so the cards, badges, tables, alerts and messages it creates use Bootstrap classes too.

## Requirements

1. **Setup**: Bootstrap installed with npm; `scss/main.scss` uses `@use "bootstrap/scss/bootstrap" with (...)`;
   `npm run build:css` produces `css/styles.css`; Bootstrap's JavaScript bundle is copied to `vendor/bootstrap/` by an
   npm script, so the site runs with `npm start` alone (no CDN, no `node_modules` at run time).
2. **Theme**: ShopLite's orange as `$primary` with dark text on buttons (`$min-contrast-ratio: 4.5`); a link colour that
   reaches 4.5:1 on white; dark-mode colours; a visible focus ring; ShopLite's radii and fonts. No `!important`
   overrides of Bootstrap and no edits to Bootstrap's own files.
3. **Custom CSS**: milestone 2's partials that Bootstrap replaces are deleted. What's left (`_shoplite.scss` or similar)
   is short and only does what Bootstrap can't: for example the logo on the dark navbar, the card hover, print styles.
4. **Navbar** on every page: collapses below `lg`, current page marked (`.active`, `aria-current="page"`), search,
   Sign in, and a cart button with the live count. `src/menu.ts` and its script are deleted.
5. **Colour mode**: a Theme dropdown with Light, Dark and Auto (device setting), saved in `localStorage` and applied by
   a small script in the `<head>`, so the page never flashes the wrong colours. The rule lives in a pure TypeScript
   function (for example `resolveTheme(saved, systemPrefersDark)`) with unit tests.
6. **Pages**: every page uses Bootstrap's grid, components and utilities:
   - **Home**: hero with art direction (`<picture>`), featured products as cards, "why ShopLite" and newsletter sections.
   - **Products**: breadcrumb; the filter form in an `offcanvas-lg` drawer opened by a Filters button below `lg`;
     a card grid of 1, 2 and 3 columns; stock shown as badges; the "no results" message full width.
   - **Product pages**: breadcrumb; photo and a buy box side by side from `md`; Add to cart confirmed by a **toast**;
     the delivery estimate with form classes; a **modal** with the delivery and returns policy; specifications and
     questions in an **accordion**; related products as cards.
   - **Cart**: a Bootstrap table that scrolls inside `.table-responsive` on phones; remove and Undo; buttons that are
     full width on phones.
   - **Checkout**: a responsive form grid; the order summary first on phones and in a sticky card beside the form from
     `lg`; **Bootstrap validation** (`.was-validated`, `.invalid-feedback`) with focus moved to the first invalid field.
   - **Sign in, register, contact, about, admin, thank-you, 404, offline**: centred cards, form grids, a `.ratio`
     map and video, responsive tables.
7. **TypeScript**: every element the scripts create uses Bootstrap classes; `window.bootstrap` is typed (a small
   `.d.ts` declaring only what you use); the page still works if Bootstrap's script fails to load (for example, the
   toast falls back to being shown statically). `npm run typecheck` and `npm test` pass.
8. **Icons**: Bootstrap Icons, as an inline SVG sprite or the icon font, with `aria-hidden="true"` on decorative
   icons and text (or `aria-label`) on icon-only buttons.
9. **Responsive and accessible**: no sideways scrolling at 320, 375, 768 and 1280 px; every control works with the
   keyboard; visible focus; text contrast at least 4.5:1 in light and dark mode; `html-validate` passes.
10. **Same shop**: search, filters, cart, delivery fees, coupons and checkout work exactly as in milestone 4, with no
    console errors. The service worker cache is renamed (`shoplite-m5-v1`) and lists the new files.
11. **Bonus**: a product photo gallery carousel (user-controlled, no auto-play) using the 400px and 800px images; or
    a "Quick view" modal on the product cards.

## Steps

1. Copy the starter in, merge `package.json`, `npm install`.
2. Fill in the theme in `scss/main.scss`, delete the replaced partials, `npm run build:css`. The site will look broken
   until the HTML uses Bootstrap's classes: that's expected.
3. Paste the navbar into every page (start with `index.html`), add the scripts at the end of `<body>` and the
   colour-mode script in `<head>`. Delete `src/menu.ts`; point `app.ts` at the new cart counters.
4. Rebuild the pages, simplest first: thank-you, 404, sign in, register, contact, about, admin; then home, products,
   product pages, cart and checkout.
5. Update the TypeScript that builds HTML: `products.ts` (cards, badges, empty state), `product.ts` (toast, estimate),
   `cart.ts` (table, buttons, alerts), `checkout.ts` (summary, validation). Add `theme.ts` and its tests.
6. Test every page at four widths, with the keyboard, and in dark mode. Rename the service worker cache. Run every check.

## Checkpoints

| Checkpoint | After | Done when |
|---|---|---|
| A | Session 1 | Bootstrap installed, theme compiled, navbar and footer on every page, sign-in and register pages done |
| B | Session 2 | Home and products pages: card grids, badges, utilities, icons |
| C | Session 3 | Product pages (toast, modal, accordion), colour-mode menu, contact, about, admin |
| D | Session 4 | Cart and checkout responsive with Bootstrap validation; every page checked at four widths; all checks pass |

## Grading rubric (100 points)

| Criterion | Excellent | Points |
|---|---|---|
| Setup and build | Bootstrap from npm, compiled with Sass, JavaScript copied to `vendor/` by a script; no CDN | 10 |
| Theme | Orange primary with dark button text, 4.5:1 links, dark-mode colours, focus ring; no `!important` or edited Bootstrap files | 15 |
| Custom CSS | Old partials deleted; what's left is short and only does what Bootstrap can't | 5 |
| Navbar and colour mode | Collapses below `lg`, current page, live cart count; Light/Dark/Auto saved and applied with no flash; tested `resolveTheme` | 15 |
| Pages and components | Every page rebuilt; offcanvas filters, toast, modal, accordion, cards, breadcrumbs, tables and embeds used where they fit | 20 |
| TypeScript | Created elements use Bootstrap classes; `window.bootstrap` typed; works without Bootstrap's script; typecheck and tests pass | 10 |
| Responsive and accessible | No sideways scrolling at 320–1280 px; keyboard, focus, contrast in both modes; icon buttons labelled; valid HTML | 15 |
| Same shop | Every feature works as before, no console errors, service worker updated | 10 |

## For the instructor

- The reference build passes 21 unit tests (the 18 from milestone 4 plus three for `resolveTheme`), html-validate on
  all 18 pages, a sideways-scrolling check on every page at 320, 375, 768 and 1280 px, and a 21-step browser test of
  the flows (filters from the URL, the empty state, the offcanvas drawer, Add to cart with the toast and the count, the
  delivery estimate and modal, the cart with remove and Undo, checkout validation and focus, and the colour mode saved
  across reloads).
- Things the reference build ran into, worth warning students about:
  - Visually hidden labels inside `.table-responsive` made the admin page scroll sideways on phones: they're
    absolutely positioned and escape the scrolling box. `position-relative` on the wrapper contains them.
  - A `top` offset meant for a sticky card also moved it on phones, where the card is only `position: relative`
    (every `.card` is), so it covered the first form field. Set sticky offsets inside the breakpoint where the element
    is sticky.
  - `form.querySelector(":invalid")` returns the `<fieldset>`, not the field: fieldsets match `:invalid` too. Query
    `input:invalid, select:invalid, textarea:invalid`.
  - A `.row` directly on a `<fieldset>` pulls its legend and first field upwards (the row's negative gutter margin).
    Put the row inside the fieldset, after the legend.
  - `<ins>` (the sale price) is underlined by default; style it once in `_shoplite.scss`, because the products page
    builds its cards in TypeScript.
- Common problems: putting Bootstrap's script before the page modules, or forgetting it (dropdowns, the toggler and
  the offcanvas do nothing); removing the `id`s the TypeScript looks up while changing the markup; `col-*` classes
  inside a `row-cols-*` row; white text on the orange buttons; `g-5` gutters that scroll sideways on phones.
- The product photos are 4:3 (400×300 and 800×600): check that students' `width` and `height` attributes match.
