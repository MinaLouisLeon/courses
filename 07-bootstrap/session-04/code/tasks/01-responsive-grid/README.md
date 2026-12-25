# Task 01: a responsive product listing

Make the product listing responsive with the grid. Test at phone width (DevTools device toolbar) and desktop width:
some checks change with the window width, so they must pass at both.

1. `#layout`: a `.row` with gutters. `#filters` takes 3 of 12 columns from `lg`, `#results` takes 9. Below `lg` both are
   full width, and the **results come first** (the filters move after them, then back to the left from `lg`).
2. `#grid`: one product per row on phones, two from `sm`, three from `xl` (row columns), with `g-3` gutters. Every
   `.product` is a column, and every card fills the column's height.
3. `#toolbar`: the count and the sort box stacked on phones, on one line at opposite ends from `sm` (flex utilities).
4. `#promo`: hidden on phones, visible from `md`.
5. Nothing scrolls sideways.

Open `index.html` in the browser: the **Checks** panel at the bottom of the page shows what's done. Refresh after each change.
