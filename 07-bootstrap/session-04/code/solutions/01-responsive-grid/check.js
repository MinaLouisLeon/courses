/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has, sideBySide }) => {
  const wide = (bp) => innerWidth >= bp;
  const firstRowCount = (els) => els.filter((el) => Math.abs(el.getBoundingClientRect().top - els[0].getBoundingClientRect().top) < 2).length;
  check("1. #layout is a .row with gutters (g-* or gx-*/gy-*)", () => has($("#layout"), "row") && /\bg[xy]?-\d/.test($("#layout").className));
  check("2. #filters is .col-lg-3 and #results is .col-lg-9", () => has($("#filters"), "col-lg-3") && has($("#results"), "col-lg-9"));
  check("3. " + (wide(992) ? "From 992px the filters are beside the results, on the left" : "Below 992px the results come first and the filters after them"), () => {
    const f = $("#filters").getBoundingClientRect(), r = $("#results").getBoundingClientRect();
    return wide(992) ? sideBySide([$("#filters"), $("#results")]) && f.left < r.left : r.top < f.top;
  });
  check("4. #grid is a .row with row-cols-1, row-cols-sm-2 and row-cols-xl-3", () => has($("#grid"), "row", "row-cols-1", "row-cols-sm-2", "row-cols-xl-3"));
  check("5. Every .product is a .col", () => $$("#grid > .product").length === 6 && $$("#grid > .product").every((p) => has(p, "col")));
  const want = innerWidth >= 1200 ? 3 : innerWidth >= 576 ? 2 : 1;
  check(`6. At this width (${innerWidth}px) the first row has ${want} product${want > 1 ? "s" : ""}`, () => firstRowCount($$("#grid > .product")) === want);
  check("7. The grid has gutters (g-3 or g-4)", () => /\bg-[34]\b/.test($("#grid").className));
  check("8. The cards in a row are the same height (.h-100)", () => $$("#grid .card").every((c) => has(c, "h-100")));
  check("9. #toolbar is a flex column on phones and a row from sm (d-flex flex-column flex-sm-row)", () => has($("#toolbar"), "d-flex", "flex-column", "flex-sm-row"));
  check("10. " + (wide(576) ? "From 576px the count and the sort box are on one line, at opposite ends" : "Below 576px the count and the sort box are stacked"), () => {
    const kids = [...$("#toolbar").children];
    return wide(576) ? sideBySide(kids.map((k) => k)) || Math.abs(kids[0].getBoundingClientRect().bottom - kids[1].getBoundingClientRect().bottom) < 20 && has($("#toolbar"), "justify-content-sm-between") : kids[1].getBoundingClientRect().top >= kids[0].getBoundingClientRect().bottom - 1;
  });
  check("11. " + (wide(768) ? "From 768px the #promo banner is visible" : "Below 768px the #promo banner is hidden (d-none d-md-block)"), () => ($("#promo").getBoundingClientRect().height > 0) === wide(768) && has($("#promo"), "d-none", "d-md-block"));
  check("12. The page doesn't scroll sideways", () => document.documentElement.scrollWidth <= innerWidth);
});
