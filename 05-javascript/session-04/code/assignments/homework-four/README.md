# Homework four: favourites

Customers want to save products for later. Build a favourites feature for ShopLite's product list in `script.js`.
`index.html` and the `<template>` are given; the product data is at the top of `script.js`.

## Requirements

1. Render the six products into `#grid` from the `<template id="product">`, with `data-id` on each `<li>`, the name,
   and the price as `"1,450 EGP"`.
2. Clicking a ♡ button toggles that product as a favourite: `aria-pressed` `"true"`/`"false"`, ♥ when on, ♡ when off.
   Keep the visually hidden "Favourite" text.
3. `#fav-count` shows the number of favourites; `#fav-status` announces "Added X to favourites." or "Removed X from
   favourites."
4. Keyboard users keep their place: after a click re-renders the list, focus goes back to the same button.
5. Favourites are saved in `localStorage` under `"shoplite-favourites"` as a JSON array of ids, and loaded when the
   page opens. Broken or missing data must not crash the page (`try/catch`).
6. The "Show favourites only" checkbox filters the list; with no favourites, show "No favourites yet." in the list.
7. Use **one** click listener on `#grid` (event delegation), `textContent` for product data, and no inline handlers.
8. Bonus: open the page in two tabs; favourites in one tab update the other (`storage` event).

Open `index.html` and check the **Checks** panel. It clicks your buttons, so reload to see your real saved state.

## Rubric (15 points)

| Criterion | Points |
|---|---|
| All checks pass | 6 |
| Delegation, `textContent`, `replaceChildren`/template used correctly; no `innerHTML` with data | 3 |
| Accessible: `aria-pressed`, status message, focus kept, works with the keyboard | 3 |
| Defensive storage and clean, small functions (`render`, `save`, `load`) | 3 |
