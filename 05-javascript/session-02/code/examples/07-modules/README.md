# Example 07: modules (a preview)

Every file in this folder is an **ES module**: it has its own scope, and it shares code with `export` and `import`.

```bash
node main.js
```

| File | Shows |
|---|---|
| `money.js` | Named exports: `formatEGP` and `VAT` |
| `delivery.js` | A default export plus a named one, importing from `money.js` |
| `main.js` | Imports from both and uses them |

Modules replace the old habit of putting everything in global variables. ShopLite uses modules from Session 4
(`<script type="module">`), and React is built entirely from them.
