# Lab 1: Product page

Build `product.html` for the **KX-80 mechanical keyboard** using the content in `content.md`.

## Requirements

1. Start from the template (`page` snippet from `examples/01-template`, or `!`). Real `<title>` and description.
2. Header with the logo linking home (good functional `alt`) and a nav list.
3. One `<article>` with the `<h1>`.
4. The product photo in a `<figure>` with `<figcaption>`, using `<picture>`: WebP first, JPEG fallback,
   both with `srcset` (400w and 800w). Set `width`, `height` and a descriptive `alt`.
5. The price in `<strong>` and the old price in `<del>`.
6. A specifications **table** with `<caption>` and row headers (`<th scope="row">`).
7. An "In the box" list and two FAQ questions in `<details>`/`<summary>`.
8. An `<aside>` with two related products, and a footer with an email (`mailto:`) and phone (`tel:`) link.

**Done when:** `npx html-validate product.html` (or validator.w3.org) shows no errors, and the page works with the
keyboard only (Tab through it).
