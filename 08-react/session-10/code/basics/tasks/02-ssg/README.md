# Task 02: static site generation

In `ssg.tsx` (the pages are given in `pages.tsx`):

1. **`pages()`**: the home page (`"/"`, title `"ShopLite"`), then one page per product
   (`"/products/<id>/"`, title `"<name> · ShopLite"`), each with its React element.
2. **`buildSite(outDir)`**: for every page, render the element with **`prerender`** from `react-dom/static`, and
   write a complete document (`<!doctype html>`, `<title>`, `<link rel="canonical" href="https://shoplite.example<path>">`)
   to `<path>/index.html`. Then write `sitemap.xml` with a `<url><loc>…</loc></url>` per page. Return the files
   written, relative to `outDir`, in that order.

```bash
npm run task tasks/02-ssg     # type check, then 4 tests
```

Solution: `solutions/02-ssg/`.
