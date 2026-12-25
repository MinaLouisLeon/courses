/* global SelfCheck, bootstrap */
SelfCheck.run(({ check, $, has }) => {
  const tip = $("#delivery-tip"), pop = $("#cod-pop"), modal = $("#returns");
  check("1. The info button has data-bs-toggle=\"tooltip\" and the title text", () => tip.dataset.bsToggle === "tooltip" && (tip.dataset.bsTitle ?? tip.title) === "Free on orders from 1,000 EGP");
  check("2. The tooltip has been created (bootstrap.Tooltip.getInstance)", () => bootstrap.Tooltip.getInstance(tip) !== null);
  check("3. The popover button has a title and content", () => pop.dataset.bsToggle === "popover" && (pop.dataset.bsTitle ?? pop.title) === "Cash on delivery" && pop.dataset.bsContent === "Available for orders up to 5,000 EGP.");
  check("4. The popover has been created", () => bootstrap.Popover.getInstance(pop) !== null);
  check("5. #returns is a .modal .fade with tabindex=\"-1\" and aria-labelledby=\"returns-title\"", () => has(modal, "modal", "fade") && modal.getAttribute("tabindex") === "-1" && modal.getAttribute("aria-labelledby") === "returns-title");
  check("6. Inside: .modal-dialog > .modal-content with .modal-header, .modal-body and .modal-footer", () => $("#returns > .modal-dialog > .modal-content .modal-header") !== null && $("#returns .modal-body") !== null && $("#returns .modal-footer") !== null);
  check("7. The title is a .modal-title, with a close button (.btn-close, data-bs-dismiss=\"modal\", aria-label)", () => has($("#returns-title"), "modal-title") && $("#returns .modal-header .btn-close")?.dataset.bsDismiss === "modal" && $("#returns .btn-close").hasAttribute("aria-label"));
  check("8. The Close button in the footer also dismisses the modal", () => $("#close-returns").dataset.bsDismiss === "modal" && has($("#close-returns"), "btn"));
  check("9. \"Returns policy\" opens the modal (data-bs-toggle=\"modal\", data-bs-target=\"#returns\")", () => $("#open-returns").dataset.bsToggle === "modal" && $("#open-returns").dataset.bsTarget === "#returns");
  check("10. Clicking it really opens the modal", () => {
    $("#open-returns").click();
    // Bootstrap opens the modal after the backdrop's fade, so read the modal's own state rather than its classes
    const instance = bootstrap.Modal.getInstance(modal);
    const open = instance !== null && instance._isShown === true;
    instance?.hide();
    return open;
  });
});
