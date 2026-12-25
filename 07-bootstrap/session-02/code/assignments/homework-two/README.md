# Homework two: the product listing page

`index.html` has ShopLite's product listing content with no Bootstrap classes. Build it with components, utilities,
icons and cards:

- **Header**: a dark bar with the content in a `.container`; the brand with a decorative icon; the cart link as an
  outline button with a cart icon and a pill badge showing 2 (plus visually hidden text "items").
- **Layout**: the category filters `.col-lg-3` beside the products' column `.col-lg-9` (wrap the products section and
  the pagination in that column).
- **Categories**: a list group, with "All products" active (`aria-current`), and each count as a pill badge.
- **Products**: row columns (1, then 2 from `sm`, then 3 from `xl`) of equal-height cards with square images (`.ratio
  .ratio-1x1` and `object-fit-cover`), a stretched link, a Sale badge where there's an old price, and a stock badge in
  the footer: "Sold out" (headphones, stock 0), "Only N left" (stock under 10) or "In stock".
- **Pagination**: centred, with page 1 active.

The Checks panel has 13 checks. Test at phone, tablet and desktop widths.

## Rubric (15 points)

| Criterion | Points |
|---|---|
| All checks pass | 8 |
| Looks right from 375px to 1400px, in light and dark mode | 3 |
| Icons and badges are accessible (aria-hidden, visually hidden text) | 2 |
| Valid HTML | 2 |
