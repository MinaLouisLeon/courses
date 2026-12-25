/* global SelfCheck, bootstrap */
SelfCheck.run(({ check, $, $$, has }) => {
  check("1. The header is a responsive navbar (.navbar .navbar-expand-*) with a .navbar-toggler and a .navbar-collapse", () => has($("#site-header"), "navbar") && /navbar-expand-(sm|md|lg)/.test($("#site-header").className) && $("#site-header .navbar-toggler") !== null && $("#site-header .navbar-collapse") !== null);
  check("2. Products is the current page in the navbar (.nav-link.active, aria-current)", () => has($("#nav-products"), "nav-link", "active") && $("#nav-products").getAttribute("aria-current") === "page");
  check("3. The breadcrumb is a nav > ol.breadcrumb whose last item is the current page", () => { const items = $$("#crumbs ol.breadcrumb .breadcrumb-item"); return $("#crumbs").tagName === "NAV" && items.length === 3 && items[2].getAttribute("aria-current") === "page"; });
  check("4. #photos is a .carousel.slide with three .carousel-item, the first .active", () => has($("#photos"), "carousel", "slide") && $$("#photos .carousel-item").length === 3 && has($("#photos .carousel-item"), "active"));
  check("5. The carousel has previous/next controls with visually hidden labels", () => ["prev", "next"].every((d) => $(`#photos [data-bs-slide="${d}"] .visually-hidden`) !== null));
  check("6. The carousel doesn't play by itself (no data-bs-ride=\"carousel\")", () => $("#photos").dataset.bsRide !== "carousel");
  check("7. The info button has a tooltip, created with JavaScript", () => $("#delivery-info").dataset.bsToggle === "tooltip" && bootstrap.Tooltip.getInstance($("#delivery-info")) !== null);
  check("8. #size-modal is an accessible modal (tabindex -1, aria-labelledby, .modal-dialog > .modal-content)", () => has($("#size-modal"), "modal") && $("#size-modal").getAttribute("tabindex") === "-1" && $("#size-modal").getAttribute("aria-labelledby") === "size-title" && $("#size-modal > .modal-dialog > .modal-content") !== null);
  check("9. \"Will it fit my desk?\" opens the size modal", () => $("#open-size").dataset.bsToggle === "modal" && $("#open-size").dataset.bsTarget === "#size-modal");
  check("10. #details is an accordion, first panel open, one at a time (data-bs-parent)", () => has($("#details"), "accordion") && has($("#details .accordion-collapse"), "show") && $$("#details .accordion-collapse").every((c) => c.dataset.bsParent === "#details"));
  check("11. #mini-cart is an .offcanvas.offcanvas-end with a header (title, close button) and a body", () => has($("#mini-cart"), "offcanvas", "offcanvas-end") && $("#mini-cart .offcanvas-header .btn-close") !== null && $("#mini-cart .offcanvas-body") !== null && $("#mini-cart").getAttribute("aria-labelledby") === "mini-cart-title");
  check("12. The cart button opens the mini cart (data-bs-toggle=\"offcanvas\", aria-controls)", () => $("#cart-button").dataset.bsToggle === "offcanvas" && $("#cart-button").dataset.bsTarget === "#mini-cart" && $("#cart-button").getAttribute("aria-controls") === "mini-cart");
  check("13. Clicking the cart button really opens it", () => { $("#cart-button").click(); const open = has($("#mini-cart"), "showing") || has($("#mini-cart"), "show"); bootstrap.Offcanvas.getInstance($("#mini-cart"))?.hide(); return open; });
  check("14. The checkout link in the mini cart is a primary button", () => has($("#mini-cart a"), "btn", "btn-primary"));
});
