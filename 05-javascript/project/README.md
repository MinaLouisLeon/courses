# Course project: ShopLite milestone 3 (interactive)

In the CSS course students styled ShopLite; it looks finished, but nothing works: the cart always shows the same two
items, search does nothing, and the UX audit in Course 4 listed checkout problems. Now they make it work with plain
JavaScript, ES modules and the DOM, using the functions they wrote in Sessions 2 and 3.

| | |
|---|---|
| Starter | `starter/` (stubs for `js/lib`, the page scripts, the unit tests, and `HTML-HOOKS.md`) |
| Reference build | [`../../shoplite/`](../../shoplite/) (milestone 3) |
| Milestone 2 snapshot | `../../03-css/project/reference-m2-css.zip`, for students who need a fresh start |
| Uses | Sessions 1–4: values and operators, control flow, functions, arrays, objects, JSON, the DOM, events |
| Hand-in | A zip or a Git repository of the site, with `npm test` passing, plus a short screen recording of the checkout flow |

## Brief

Make ShopLite a working shop in the browser. There's still no server-side database (that's the Node.js course): the
cart lives in `localStorage`, the catalogue in `data/products.json`, and the checkout form still posts to the training
server (`npm start`).

## Requirements

1. **Structure**: ES modules only. Pure logic in `js/lib/` (no DOM), one module per page in `js/pages/`, `js/app.js`
   on every page. No global variables, no inline handlers, no libraries.
2. **Tests**: every `js/lib` module passes `npm test` (`node --test`). Add at least two tests of your own.
3. **Header**: the cart count is correct on every page, after every change, and in other open tabs.
4. **Add to cart** on product pages without a page reload, with a `role="status"` message, at most 5 of each product.
5. **Product list**: loaded with `fetch` from `data/products.json` and rendered from a `<template>`; live search,
   category, sort and "in stock only", kept in the address bar so results can be shared; an empty state; the six
   products in the HTML still show if JavaScript or the fetch fails.
6. **Cart page**: built from `localStorage`; change quantities, remove with Undo; subtotal, delivery and total; an
   empty state; one delegated listener per event type; keyboard focus kept after re-rendering.
7. **Delivery**: fee and days by governorate on the product, cart and checkout pages (60 EGP to Cairo, Alexandria and
   Giza in 1–2 days, 85 EGP elsewhere in 3–5 days, free from 1,000 EGP), and the site's policy text updated to match.
8. **Checkout** (the UX audit fixes): all 27 governorates; phone numbers accepted with spaces, dashes or +20 and
   checked with `setCustomValidity`; email optional; an order summary; coupons (`WELCOME10`, `SAVE200`, `FREESHIP`);
   cash on delivery only up to 5,000 EGP; the cart emptied after the order.
9. **Safe and robust**: data is inserted with `textContent` (never `innerHTML`); `JSON.parse`, `localStorage` and
   `fetch` are wrapped in `try/catch`; no errors in the console.
10. **Accessible**: everything works with the keyboard; status messages are announced; nothing depends on hover.
11. **Clean code**: ESLint (`eslint.config.js`) and html-validate pass; the service worker cache is renamed and lists
    the new files.
12. **Bonus**: favourites on the product list (homework four), or a "recently viewed" strip saved in `localStorage`.

## Checkpoints

| Checkpoint | After | Done when |
|---|---|---|
| A | Session 2 | `delivery.js` and `phone.js` pass their tests; checkout lists all 27 governorates |
| B | Session 3 | `cart.js`, `products.js`, `storage.js` and `checkout.js` pass their tests |
| C | Session 4 (lab) | Header count and Add to cart work on every product page |
| D | One week later | Product list, cart and checkout pages finished; ESLint and html-validate pass |

## Grading rubric (100 points)

| Criterion | Excellent | Points |
|---|---|---|
| Structure and modules | Pure `js/lib`, one module per page, no globals, clear names | 10 |
| Unit tests | `npm test` passes, including at least two tests the student wrote | 10 |
| Cart and header | Add, change, remove, Undo; correct counts everywhere, across tabs; limits respected | 20 |
| Product list | Fetch, template, live filters in the URL, empty state, works without JavaScript | 15 |
| Delivery and checkout | Fees by governorate everywhere; every UX-audit fix; summary, coupons, COD limit | 20 |
| Safety and robustness | `textContent` for data; defensive `JSON.parse`, storage and fetch; no console errors | 10 |
| Accessibility | Keyboard, announced status messages, focus management, no hover-only features | 10 |
| Code quality | ESLint and html-validate clean; readable, consistent code | 5 |

## For the instructor

- The reference build passes 15 unit tests (`cd shoplite && npm test`) and was checked with a 44-step browser test of
  every feature, in light and dark mode, at 375 px and 1280 px.
- The two most common problems are opening the pages from `file://` (imports and `fetch` fail; use `npm start`) and
  adding listeners inside `render()` (they pile up).
- Milestone 3 changes the store's delivery policy from milestone 2's "free over 500 EGP" to the rules used in this
  course's tasks. Point it out when students update `about.html`.
