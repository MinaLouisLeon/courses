# Milestone 4 starter

Copy these files into **your own** ShopLite (milestone 3), next to `index.html`:

| File | What to do with it |
|---|---|
| `package.json` | Merge its `scripts` and `devDependencies` into yours, then `npm install` |
| `tsconfig.json` | Compiles `src/` to `js/` (strict, with `rewriteRelativeImportExtensions`) |
| `tsconfig.test.json` | Type-checks the tests, which run on the `.ts` files |
| `src/lib/types.ts` | The data model, with TODOs |
| `src/lib/validate.ts` | Stubs for checking `products.json` |
| `tests/validate.test.ts` | The tests for `validate.ts` |

Then follow the steps in `../README.md`. If you need a clean milestone 3 to start from, unzip
`05-javascript/project/reference-m3-js.zip`.

Before you start, move your JavaScript out of the way: `js/` becomes the compiler's output folder.

```bash
mkdir src && git mv js/lib src/lib && git mv js/pages src/pages && git mv js/app.js src/app.js && git mv js/menu.js src/menu.js
```

(Rename each file to `.ts` as you convert it; until then, `tsc` ignores it.)
