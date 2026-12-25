# Lab: a responsive web application

Make ShopLite's products page work from a 320px phone to a wide desktop. `starter/index.html` has the content and
loads Bootstrap; the Checks panel at the bottom tracks progress (14 checks). Several checks depend on the window
width: test with DevTools' device toolbar at 375px and at desktop width, and refresh after resizing.

1. **Navbar**: expands from `lg`, with a container, brand, labelled toggler and a collapse for the links.
2. **Hero**: a `<picture>` that shows `hero-800` on phones and `hero-1600` from 768px (art direction), fluid. Its text
   is centred on phones and starts at the left from `md`.
3. **Filters**: a sidebar from `lg` (`col-lg-3`), a drawer below it (`offcanvas-lg offcanvas-start`, with a header,
   title and close button), opened by a "Filters" button that only shows below `lg`.
4. **Results** (`col-lg-9`): a toolbar that stacks on phones; a grid of one, two (from `sm`) or three (from `xl`)
   products with `g-3`; equal-height cards with lazy-loaded images; the delivery map as a 21:9 embed.
5. **Footer**: one column on phones, three from `md`; the newsletter form inline from `md`, with a hidden label.
6. **Cart bar**: fixed to the bottom on phones only; give the body enough bottom padding on phones so the bar never
   covers the footer.
7. Nothing scrolls sideways at any width.

The solution is in `../solutions/lab/`.
