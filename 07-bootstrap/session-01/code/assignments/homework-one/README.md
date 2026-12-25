# Homework one: ShopLite's contact page

`index.html` has the content of ShopLite's contact page with no Bootstrap classes. Lay it out and style it:

- A header and footer with their content in `.container`s (a dark header with light links, as in Task 01).
- A `.display-6` heading and a `.lead` introduction.
- The form and the "Other ways to reach us" section as two columns of one row: the form `.col-lg-7`, the details
  `.col-lg-5`. On large screens the **form comes first** (left), but in the HTML it stays second: use `order-lg-*`.
  (Put the form inside its own column `<div>`: an element that's both a `.col` and a `.row` overflows the page.)
- The form as a grid (`.row g-3`), with name and email side by side from `md`, `SL-` joined to the order number with an
  input group, and an `.invalid-feedback` message for every required field (the script is given).
- A responsive image, a `.table` for the opening times, and a list without bullets.

Open `index.html`: the Checks panel shows your progress. Resize the window to test phones and desktops.

## Rubric (15 points)

| Criterion | Points |
|---|---|
| All checks pass | 8 |
| Looks right from 375px to 1400px wide (no sideways scrolling, sensible spacing) | 3 |
| Form fields correctly labelled, validation messages appear on submit | 2 |
| Valid HTML (`npx html-validate index.html`) | 2 |
