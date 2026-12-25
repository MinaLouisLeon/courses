# Homework three: make it responsive

Take your homework-two page (hero banner and product section) and make it work from **320 px to 1600 px**.

## Requirements

1. **Mobile first**: base styles for small screens, `min-width` media queries (in `rem`) for bigger ones. At least two
   breakpoints, chosen where **your content** breaks, not by device name.
2. **Layout**: the page layout changes with `grid-template-areas`; the product grid uses `auto-fit`/`minmax()`.
3. **Fluid sizing**: headings and section padding with `clamp()`; the page width with `min()`.
4. **One container query**: the product card changes layout based on its container.
5. **Responsive images**: `srcset` + `sizes` for product photos; a `<picture>` with a different crop for the hero on phones.
6. **Navigation**: collapses behind a Menu button (`aria-expanded`) under your smallest breakpoint, and works without
   JavaScript.
7. **Accessibility**: no horizontal scrolling at 320 px; works at 200% zoom; touch targets at least 44 px on touch
   screens; the visual order matches the source order.
8. **Print**: a print stylesheet that hides the navigation and the hero.

## Grading

| Criterion | Points |
|---|---|
| Mobile-first media queries at content breakpoints | 15 |
| Layout changes with Grid areas; auto-fit grid | 20 |
| Fluid sizing with clamp() and min() | 10 |
| Container query card | 10 |
| Responsive images and art direction | 15 |
| Accessible responsive navigation | 15 |
| Reflow, zoom, targets and order | 10 |
| Print styles | 5 |
