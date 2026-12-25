# Milestone 5 starter

Copy these files into **your own** ShopLite (milestone 4), next to `index.html`:

| File | What to do with it |
|---|---|
| `package.json` | Merge its `scripts` and `dependencies` into yours, then `npm install` (this also copies Bootstrap's JavaScript into `vendor/bootstrap/`) |
| `scripts/copy-vendor.mjs` | The script behind `npm run vendor` |
| `scss/main.scss` | Replaces your `scss/main.scss`: Bootstrap with ShopLite's theme, with TODOs |
| `scss/_shoplite.scss` | The few custom styles Bootstrap doesn't provide, with TODOs |
| `navbar.html` | The new header, to adapt and paste into every page |

Then follow the steps in `../README.md`. If you need a clean milestone 4 to start from, unzip
`06-typescript/project/reference-m4-ts.zip`.

Every page then loads, in this order:

```html
<!-- in <head>: the colour-mode script (see ../README.md), then -->
<link rel="stylesheet" href="css/styles.css" />
<!-- at the end of <body> -->
<script src="vendor/bootstrap/bootstrap.bundle.min.js"></script>
<script type="module" src="js/app.js"></script>
<script type="module" src="js/pages/PAGE.js"></script>   <!-- if the page has one -->
<script src="register-sw.js"></script>
```

Keep every `id`, `name` and `data-*` attribute your TypeScript uses (`#cart`, `#summary`, `#checkout-form`,
`form.buy`, `.filters`, `.card-section`, `#card-template`…): change the classes around them, not the hooks.
