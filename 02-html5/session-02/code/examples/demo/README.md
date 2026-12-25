# Demo: build a product page from scratch

Build `product.html` live, step by step, explaining each choice. The finished file is here for reference.

1. **Template** (`page` snippet or `!`): title "Mechanical keyboard KX-80 | ShopLite", description.
2. **Header + nav** with the logo as a functional image (`alt="ShopLite home"`).
3. **Breadcrumb** `<nav aria-label="Breadcrumb">` with an `<ol>`.
4. **Article** with the `<h1>`.
5. **Figure + picture**: WebP with JPEG fallback, `srcset` for two sizes, good `alt`, `figcaption`.
6. **Price** with `<strong>` and the old price in `<del>`.
7. **Specs table** with `<caption>` and `<th scope="row">`.
8. **In the box** list, **FAQ** with `<details>`.
9. **Aside** "You may also like" with descriptive links.
10. **Footer** with `<address>`, email and phone links.
11. **Validate** with html-validate or validator.w3.org, then run **Lighthouse → Accessibility**.
12. **Publish** with Netlify Drop to show the whole journey (optional).
