/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has }) => {
  check("1. #promo is a dismissible info alert (.alert .alert-info .alert-dismissible, role=\"alert\")", () => has($("#promo"), "alert", "alert-info", "alert-dismissible") && $("#promo").getAttribute("role") === "alert");
  check("2. The alert has a close button (.btn-close, data-bs-dismiss=\"alert\", aria-label)", () => { const b = $("#promo .btn-close"); return b !== null && b.dataset.bsDismiss === "alert" && b.hasAttribute("aria-label"); });
  check("3. \"Sale\" is a red badge (.badge .text-bg-danger)", () => has($("#sale-badge"), "badge", "text-bg-danger"));
  check("4. \"Only 3 left\" is shown as a warning badge", () => $("#stock .badge.text-bg-warning, #stock.badge.text-bg-warning") !== null);
  check("5. The quantity controls are a .btn-group with role=\"group\" and an aria-label", () => has($("#qty"), "btn-group") && $("#qty").getAttribute("role") === "group" && $("#qty").hasAttribute("aria-label"));
  check("6. − and + are outline buttons with aria-labels", () => ["#minus", "#plus"].every((s) => has($(s), "btn") && [...$(s).classList].some((c) => c.startsWith("btn-outline-")) && $(s).hasAttribute("aria-label")));
  check("7. \"Add to cart\" is a large primary button, \"Save\" a large outline button", () => has($("#add"), "btn", "btn-primary", "btn-lg") && has($("#wish"), "btn", "btn-lg") && [...$("#wish").classList].some((c) => c.startsWith("btn-outline-")));
  check("8. The features are a .list-group with .list-group-item items", () => has($("#features"), "list-group") && $$("#features li").every((li) => has(li, "list-group-item")));
  check("9. #free-delivery is a .progress (role=\"progressbar\", aria-valuenow=\"65\") with a 65% .progress-bar", () => has($("#free-delivery"), "progress") && $("#free-delivery").getAttribute("role") === "progressbar" && $("#free-delivery").getAttribute("aria-valuenow") === "65" && $("#free-delivery .progress-bar")?.style.width === "65%");
  check("10. #added is a .toast (role=\"status\") inside a fixed .toast-container", () => has($("#added"), "toast") && $("#added").getAttribute("role") === "status" && has($("#toast-area"), "toast-container", "position-fixed"));
  check("11. Clicking \"Add to cart\" shows the toast", () => { $("#add").click(); return has($("#added"), "showing") || has($("#added"), "show"); });
});
