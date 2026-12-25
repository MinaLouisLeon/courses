/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has }) => {
  const nav = $("#site-nav");
  check("1. #site-nav is a .navbar that expands from lg (.navbar-expand-lg)", () => has(nav, "navbar", "navbar-expand-lg"));
  check("2. Its content is in a .container, and the brand is a .navbar-brand", () => $("#site-nav > .container") !== null && has($("#brand"), "navbar-brand"));
  const toggler = $("#site-nav .navbar-toggler");
  check("3. A .navbar-toggler button with data-bs-toggle=\"collapse\", aria-controls, aria-expanded and aria-label", () => toggler !== null && toggler.dataset.bsToggle === "collapse" && toggler.hasAttribute("aria-controls") && toggler.hasAttribute("aria-expanded") && toggler.hasAttribute("aria-label"));
  check("4. The toggler's target is the .collapse.navbar-collapse that holds the links", () => { const t = $(toggler?.dataset.bsTarget ?? "#none"); return has(t, "collapse", "navbar-collapse") && t.contains($("#nav-links")); });
  check("5. The links are a .navbar-nav of .nav-item / .nav-link", () => has($("#nav-links"), "navbar-nav") && $$("#nav-links > li").every((li) => has(li, "nav-item") && has(li.firstElementChild, "nav-link")));
  check("6. Products is the current page (.active, aria-current=\"page\")", () => has($("#link-products"), "active") && $("#link-products").getAttribute("aria-current") === "page");
  check("7. " + (innerWidth >= 992 ? "From 992px the links are visible without the toggler" : "Below 992px the links are hidden until the toggler is pressed"), () => (innerWidth >= 992) === ($("#nav-links").getBoundingClientRect().height > 0));
  const crumbs = $$("#crumbs .breadcrumb-item");
  check("8. The breadcrumb is an <ol class=\"breadcrumb\"> with three .breadcrumb-item", () => $("#crumbs > ol.breadcrumb") !== null && crumbs.length === 3);
  check("9. The last crumb is the current page (.active, aria-current, not a link)", () => has(crumbs[2], "active") && crumbs[2].getAttribute("aria-current") === "page" && crumbs[2].querySelector("a") === null);
  const items = $$("#details .accordion-item");
  check("10. #details is an .accordion with three .accordion-item", () => has($("#details"), "accordion") && items.length === 3);
  check("11. Each item has an .accordion-button with aria-expanded and aria-controls", () => items.every((i) => { const b = i.querySelector(".accordion-header .accordion-button"); return b && b.hasAttribute("aria-expanded") && b.hasAttribute("aria-controls"); }));
  check("12. Only the first panel is open (.show), and the others' buttons are .collapsed", () => has(items[0].querySelector(".accordion-collapse"), "show") && items.slice(1).every((i) => !has(i.querySelector(".accordion-collapse"), "show") && has(i.querySelector(".accordion-button"), "collapsed")));
  check("13. Opening one panel closes the others (data-bs-parent=\"#details\")", () => $$("#details .accordion-collapse").every((c) => c.dataset.bsParent === "#details"));
});
