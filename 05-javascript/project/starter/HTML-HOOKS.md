# HTML changes for milestone 3

Copy `js/` and `tests/` into your own ShopLite (or into `03-css/project/reference-m2-css.zip`, unzipped), merge the
`test` script into your `package.json`, then make these changes to the HTML. The reference build in `shoplite/` has
them all.

## Every page

- Before `register-sw.js`: `<script type="module" src="js/app.js"></script>`, plus the page module where there is one.
- The header cart link: `Cart <span class="count">0</span><span class="visually-hidden"> items</span>`.

| Page | Page module |
|---|---|
| `products.html` | `js/pages/products.js` |
| `product-*.html` | `js/pages/product.js` |
| `cart.html` | `js/pages/cart.js` |
| `checkout.html` | `js/pages/checkout.js` |
| `thank-you.html` | `js/pages/thank-you.js` |

## products.html

- In the filter form: a search field `<input id="q" name="q" type="search">` with a label, and a
  `<option value="name">Name: A–Z</option>` in the sort select.
- Replace the result line with `<p id="result-count" role="status">Showing 6 products.</p>`.
- A `<template id="card-template">` holding one product card with `.short`, `.price` and `.stock` paragraphs.

## product-*.html

- On the buy form: `data-price="650"` (the product's price), so the delivery estimate can be worked out.

## cart.html

- Replace the static table with `<div id="cart" class="cart-form"><p>Loading your cart…</p></div>`, a
  `<noscript>` message, `<p id="cart-status" class="notice" role="status" hidden></p>`, and the
  `.cart-actions` paragraph with the `hidden` attribute.

## checkout.html

- Wrap the form in `<div class="checkout-layout">` with a `<section class="order-summary">` holding `<div id="summary">`.
- `id="checkout-form"` on the form.
- Mobile: a loose pattern (`[+0-9 \-]{11,17}`), a new hint, and `<p id="mobile-error" class="field-error">`, both in
  `aria-describedby`.
- Email: not required.
- All 27 governorates as `<option>`s (so the form still works without JavaScript).
- `<p id="cod-note" class="field-note">` in the payment fieldset; a coupon field with `#coupon-note`; hidden `cart` and
  `total` inputs; the button text just "Place order".

## Styles

Add `scss/components/_feedback.scss` and the checkout and mobile cart rules from `shoplite/scss/pages/_cart.scss`, or
write your own: `.notice`, `.link-button`, `.delivery-estimate`, `.field-error`, `.field-note`, `.empty`,
`.checkout-layout`, `.order-summary`.
