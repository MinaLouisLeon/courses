/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has, sideBySide }) => {
  const cards = $$("#products .product");
  check("1. The header content sits in a .container, with the brand and cart link pushed apart (d-flex justify-content-between)", () => { const c = $("#site-header .container"); return c !== null && has(c, "d-flex", "justify-content-between"); });
  check("2. The brand has a decorative Bootstrap Icon (i.bi with aria-hidden=\"true\")", () => $("#brand i.bi")?.getAttribute("aria-hidden") === "true");
  check("3. The cart link is a button with a cart icon and a pill badge showing 2 (with visually hidden text)", () => has($("#cart-link"), "btn") && $("#cart-link .bi-cart") !== null && $("#cart-link .badge.rounded-pill")?.textContent.startsWith("2") && $("#cart-link .badge .visually-hidden") !== null);
  check("4. The filters are .col-lg-3 and the products' column .col-lg-9, in one .row", () => has($("#filters"), "col-lg-3") && $("#products").closest(".col-lg-9") !== null && $("#filters").parentElement === $("#products").closest(".col-lg-9").parentElement);
  check("5. On large screens the filters sit beside the products", () => innerWidth < 992 || sideBySide([$("#filters"), $("#products").closest(".col-lg-9")]));
  check("6. The categories are a .list-group; \"All products\" is .active with aria-current", () => has($("#category-list"), "list-group") && has($("#category-list li"), "active") && $("#category-list li").hasAttribute("aria-current"));
  check("7. Each category's count is a pill badge (.badge .rounded-pill)", () => $$("#category-list li").every((li) => li.querySelector(".badge.rounded-pill") !== null));
  check("8. #products is a row of row columns: 1, then 2 from sm, then 3 from xl", () => has($("#products"), "row", "row-cols-1", "row-cols-sm-2", "row-cols-xl-3"));
  check("9. Every product is an equal-height card (.card .h-100) in a .col, with .card-body and .card-footer", () => cards.length === 6 && cards.every((c) => has(c, "card", "h-100") && has(c.parentElement, "col") && c.querySelector(".card-body") && c.querySelector(".card-footer")));
  check("10. Images keep a square shape (.ratio .ratio-1x1 around them, object-fit-cover)", () => $$("#products img").every((i) => has(i.parentElement, "ratio", "ratio-1x1") && has(i, "object-fit-cover")));
  check("11. Each card shows a stock badge: Sold out (secondary), Only N left (warning) or In stock (success)", () => cards.every((c) => c.querySelector(".card-footer .badge") !== null) && $(".product[data-id=headphones] .badge.text-bg-secondary") !== null && $(".product[data-id=lamp] .badge.text-bg-warning") !== null);
  check("12. The whole card is clickable (.stretched-link)", () => $$("#products h2 a").every((a) => has(a, "stretched-link")));
  check("13. The page links are a centred .pagination with the current page .active and aria-current", () => { const ul = $("#pages .pagination"); return ul !== null && has(ul, "justify-content-center") && $("#pages .page-item.active")?.getAttribute("aria-current") === "page"; });
});
