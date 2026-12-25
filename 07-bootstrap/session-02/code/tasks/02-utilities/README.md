# Task 02: an order summary with utilities only

Style the order summary box using **only Bootstrap utility classes** (and one component: the button). No `<style>`, no
new CSS; a `style` attribute is allowed only to size the images (`width: 4rem; height: 4rem`).

- The box: a border, `rounded-3`, `shadow-sm`, `p-4`, and `bg-body-tertiary` (which also works in dark mode).
- Each line: `d-flex align-items-center gap-3`; the text `flex-grow-1`; the images small, rounded, `object-fit-cover`
  and `flex-shrink-0`; no bottom margin on the paragraphs (`mb-0`); the quantity small and muted.
- Delivery and total rows: `d-flex justify-content-between`; "Free" in `text-success`; the total `fs-5 fw-bold`.
- A full-width primary checkout button with a lock icon (`bi bi-lock-fill`, `aria-hidden="true"`), and a small, muted,
  centred "Secure checkout" line with a shield icon.

Open `index.html` in the browser: the **Checks** panel at the bottom of the page shows what's done. Refresh after each change.
