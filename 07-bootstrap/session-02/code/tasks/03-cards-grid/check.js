/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has }) => {
  const cards = $$("#grid .product");
  check("1. #grid is a .row with row-cols-1, row-cols-sm-2 and row-cols-lg-3, and a g-* gutter", () => has($("#grid"), "row", "row-cols-1", "row-cols-sm-2", "row-cols-lg-3") && /\bg-\d\b/.test($("#grid").className));
  check("2. Each product is a .card inside its own .col", () => cards.length === 6 && cards.every((c) => has(c, "card") && has(c.parentElement, "col")));
  const perRow = innerWidth >= 992 ? 3 : innerWidth >= 576 ? 2 : 1;
  check(`3. At this width there are ${perRow} card(s) per row`, () => { const firstRow = cards.filter((c) => Math.abs(c.getBoundingClientRect().top - cards[0].getBoundingClientRect().top) < 2); return firstRow.length === perRow; });
  check("4. Cards in a row are the same height (.h-100)", () => cards.every((c) => has(c, "h-100")) && (perRow === 1 || cards.slice(0, perRow).every((c) => Math.abs(c.getBoundingClientRect().height - cards[0].getBoundingClientRect().height) < 2)));
  check("5. Images are .card-img-top", () => $$("#grid img").every((i) => has(i, "card-img-top")));
  check("6. Text is in a .card-body; the name is a .card-title, the description a .card-text", () => cards.every((c) => c.querySelector(".card-body .card-title") && c.querySelector(".card-body .card-text")));
  check("7. The whole card is clickable: the name's link has .stretched-link", () => $$("#grid h2 a").every((a) => has(a, "stretched-link")));
  check("8. The price is in a .card-footer", () => cards.every((c) => c.querySelector(".card-footer .price")));
  check("9. Products with an old price show a red \"Sale\" badge (.badge .text-bg-danger)", () => cards.every((c) => (c.querySelector("del") !== null) === (c.querySelector(".badge.text-bg-danger") !== null)));
  check("10. The h2 product names are sized down with a heading class (.h5 or .h6)", () => $$("#grid h2").every((h) => has(h, "h5") || has(h, "h6")));
});
