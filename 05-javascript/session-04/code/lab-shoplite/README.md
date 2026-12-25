# Lab: ShopLite milestone 3

The session's lab is the course project: students make their own ShopLite work, using the functions they already wrote
in Sessions 2 and 3. Everything they need is in [`../../../project/`](../../../project/):

| Step | Where | Uses |
|---|---|---|
| 1 | Copy the `js/lib/` files from your Session 2 and 3 solutions (or the project starter's stubs) | Modules, `export`/`import` |
| 2 | `js/app.js`: show the cart count in the header on every page | `querySelectorAll`, `textContent`, `storage` event |
| 3 | `js/pages/product.js`: Add to cart without a page reload, with a status message | `submit`, `preventDefault`, `localStorage` |
| 4 | `js/pages/products.js`: load `products.json`, render cards from a `<template>`, live search and filters | `fetch`, `template`, `input` events |
| 5 | `js/pages/cart.js`: the cart table with quantities, Remove and Undo | `createElement`, event delegation, focus |
| 6 | `js/pages/checkout.js`: phone check, order summary, delivery fee | `setCustomValidity`, `change` |

In class, do steps 1–3 together, and start step 4. The rest is project work; the reference build is
[`../../../../shoplite/`](../../../../shoplite/).

Run the site with `npm start` (not by opening the files): `fetch` and ES modules need `http://`.
