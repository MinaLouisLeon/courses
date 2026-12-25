# Task 03: a product grid of cards

Six products, each a plain `<article class="product">`. Turn them into a card grid:

1. `#grid`: a `.row` with **row columns**: one card per row on phones, two from `sm`, three from `lg`
   (`row-cols-1 row-cols-sm-2 row-cols-lg-3`), and `g-4` gutters.
2. Wrap each product in a `.col`, and make the article a `.card` with `h-100` (equal heights).
3. `.card-img-top` on the image; the name and description in a `.card-body` (`.card-title`, `.card-text`); the price
   in a `.card-footer`.
4. Make the whole card clickable with `.stretched-link` on the name's link.
5. A red "Sale" badge on products with an old price (keyboard and lamp), positioned on the image
   (`position-absolute top-0 start-0 m-2`).

Resize the window: 1, 2 and 3 cards per row.

Open `index.html` in the browser: the **Checks** panel at the bottom of the page shows what's done. Refresh after each change.
