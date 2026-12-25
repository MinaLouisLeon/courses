# Task 03: responsive images, an embed and flex utilities

Make the KX-80's product block responsive with flex utilities, responsive images and an embed. No grid rows this time.

1. `#product`: stacked on phones, side by side from `md`, with a gap. `#media` is 5/12 wide from `md` (`col-md-5`
   works inside a flex container); `#info` grows to fill the rest.
2. The main image: a `<picture>` with a WebP `<source>` (`keyboard-400.webp 400w, keyboard-800.webp 800w`) and
   `sizes`; the `<img>` is fluid, with a JPEG `srcset`, the same `sizes`, `width`, `height` and a real alt text.
3. `#thumbs`: a flex row with a gap; thumbnails styled as `.img-thumbnail` and lazy-loaded.
4. `#buy`: a wrapping flex row with centred items and a gap; Add to cart at the end (`ms-auto`).
5. Specifications: the table from `md`, the list on phones (display utilities).
6. `#map`: a 16:9 embed; the iframe has a `title` and loads lazily.

Open `index.html` in the browser: the **Checks** panel at the bottom of the page shows what's done. Refresh after each change.
