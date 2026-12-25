# Class hooks to add to your milestone 1 pages

Milestone 2 is about CSS, so **don't change your content**. You may add classes, a few wrapper elements, the
stylesheet link and the menu script. These are the hooks the reference build uses. Your names can differ, but keep
them meaningful and consistent on every page.

## In every page's `<head>`

```html
<link rel="stylesheet" href="css/styles.css" />
<script src="js/menu.js" defer></script>
```

## Header

```html
<header class="site-header">
  <div class="header-inner">
    <a class="logo" href="index.html">…ShopLite</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="header-panel">Menu</button>
    <div class="header-panel" id="header-panel">
      <nav aria-label="Main"><ul class="nav">…</ul></nav>
      <form class="search" action="products.html" role="search">…</form>
      <ul class="header-actions">… <span class="count">2</span></ul>
    </div>
  </div>
</header>
```

Without JavaScript the panel stays open, so the menu still works. `menu.js` adds the `js` class to `<html>` and
toggles `aria-expanded`. Your CSS hides the panel only when **both** are true: `html.js` and
`aria-expanded="false"`.

## Footer and main

| Element | Class |
|---|---|
| `<footer>` | `site-footer`, with `footer-inner`, each column `footer-col`, the copyright `<p class="legal">` |
| `<main>` | `page` |

## Components and pages

| Where | Classes |
|---|---|
| Home | `hero` (copy the starter's `images/hero-*` over yours), `card-section`, `why`, `newsletter`, `inline-form` |
| Links that look like buttons | `btn`, `btn--dark`, `btn--ghost` |
| Products | `breadcrumb`, `filters`, product cards in `card-section` |
| Product pages | `product`, `product-media`, `buy`, `specs`, `faq`, `related` |
| Cart | `cart-form`, `cart-table`, `cart-actions` |
| Checkout, sign-in, register, contact, admin | `form` on the `<form>` |
| Contact, about | `map`, `video` |
| Admin | `admin-table` |

## Service worker

If you did the offline bonus, add `css/styles.css` and `js/menu.js` to the cache list and change the cache name
(for example `shoplite-m2-v1`), or returning visitors keep the unstyled pages.
