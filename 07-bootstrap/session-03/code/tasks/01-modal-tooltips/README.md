# Task 01: a modal, a tooltip and a popover

On the lamp's product page:

1. Give the info button next to "Delivery from 60 EGP" a tooltip: "Free on orders from 1,000 EGP".
2. Give "Cash on delivery?" a popover titled "Cash on delivery" with the text "Available for orders up to 5,000 EGP."
3. Make "Returns policy" open the `#returns` modal.
4. Turn `#returns` into an accessible modal: `.modal .fade`, `tabindex="-1"`, `aria-labelledby="returns-title"`, the `.modal-dialog > .modal-content` structure with a header (the title as `.modal-title`, and
   a close button with an `aria-label`), a body, and a footer whose Close button dismisses the modal.
5. Tooltips and popovers are opt-in: in the `<script>` at the bottom, create every tooltip and popover on the page.

Open `index.html` in the browser: the **Checks** panel at the bottom of the page shows what's done. Refresh after each change.
