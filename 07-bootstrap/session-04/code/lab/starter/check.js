/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has, sideBySide }) => {
  const w = innerWidth;
  const firstRowCount = (els) => els.filter((el) => Math.abs(el.getBoundingClientRect().top - els[0].getBoundingClientRect().top) < 2).length;
  check("1. #site-nav is a .navbar-expand-lg with a .container, a brand and a labelled .navbar-toggler", () => has($("#site-nav"), "navbar", "navbar-expand-lg") && $("#site-nav > .container .navbar-brand") !== null && $("#site-nav .navbar-toggler")?.hasAttribute("aria-label") === true);
  check("2. " + (w >= 992 ? "From 992px the links are visible" : "Below 992px the links are folded into the toggler"), () => has($("#main-nav"), "collapse", "navbar-collapse") && has($("#nav-links"), "navbar-nav") && ($("#nav-links").getBoundingClientRect().height > 0) === (w >= 992));
  check("3. The hero is a <picture> that switches to hero-1600 from 768px (art direction); the <img> is fluid", () => { const s = $("#hero-img")?.closest("picture")?.querySelector("source[media]"); return s !== null && s !== undefined && /min-width:\s*768px/.test(s.media) && /hero-1600/.test(s.srcset) && has($("#hero-img"), "img-fluid"); });
  check("4. The hero text is centred on phones and starts at the left from md", () => has($("#hero-text"), "text-center", "text-md-start"));
  check("5. #filters is an .offcanvas-lg (offcanvas-start) with tabindex=\"-1\", aria-labelledby and a close button", () => has($("#filters"), "offcanvas-lg", "offcanvas-start") && $("#filters").getAttribute("tabindex") === "-1" && $("#filters").hasAttribute("aria-labelledby") && $("#filters .btn-close[data-bs-dismiss='offcanvas']") !== null);
  check("6. " + (w >= 992 ? "From 992px the filters are a sidebar beside the results, and the Filters button is hidden" : "Below 992px the filters are hidden in a drawer, and the Filters button opens it"), () => {
    const btn = $("#filters-button"), visible = btn.getBoundingClientRect().height > 0;
    const opens = btn.dataset.bsToggle === "offcanvas" && btn.dataset.bsTarget === "#filters";
    return w >= 992 ? !visible && sideBySide([$("#filters").parentElement, $("#results")]) : visible && opens && getComputedStyle($("#filters")).visibility === "hidden";
  });
  const prods = $$("#grid > .product");
  check("7. #grid: a .row with row-cols-1, -sm-2, -xl-3 and g-3; every product is a .col", () => has($("#grid"), "row", "row-cols-1", "row-cols-sm-2", "row-cols-xl-3", "g-3") && prods.length === 6 && prods.every((p) => has(p, "col")));
  const want = w >= 1200 ? 3 : w >= 576 ? 2 : 1;
  check(`8. At this width (${w}px) the first row has ${want} product${want > 1 ? "s" : ""}`, () => firstRowCount(prods) === want);
  check("9. The cards are .h-100 and their images load lazily", () => $$("#grid .card").every((c) => has(c, "h-100") && c.querySelector("img")?.getAttribute("loading") === "lazy"));
  check("10. #toolbar is a column on phones and a row from sm (d-flex flex-column flex-sm-row)", () => has($("#toolbar"), "d-flex", "flex-column", "flex-sm-row"));
  check("11. #map keeps a 21:9 ratio (.ratio .ratio-21x9)", () => has($("#map"), "ratio", "ratio-21x9"));
  check("12. Footer: row-cols-1 row-cols-md-3; the newsletter form is inline from md (row row-cols-md-auto) with a hidden label", () => has($("#footer-cols"), "row", "row-cols-1", "row-cols-md-3") && has($("#newsletter"), "row", "row-cols-md-auto") && has($("label[for='news-email']"), "visually-hidden"));
  check("13. " + (w >= 768 ? "From 768px the #cart-bar is hidden" : "Below 768px the #cart-bar is fixed to the bottom and doesn't cover the footer"), () => {
    const bar = $("#cart-bar"), h = bar.getBoundingClientRect().height;
    if (w >= 768) return has(bar, "d-md-none") && h === 0;
    return has(bar, "fixed-bottom") && h > 0 && parseFloat(getComputedStyle(document.body).paddingBottom) >= h - 1;
  });
  check("14. The page doesn't scroll sideways", () => document.documentElement.scrollWidth <= innerWidth);
});
