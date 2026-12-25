/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has, sideBySide }) => {
  const form = $("#contact");
  const formCol = form.closest("[class*=col-lg]") ?? form;
  const section = $("section[aria-labelledby=ways]");
  check("1. Header, main and footer content each sit in a .container", () => $("header .container") !== null && ($("main.container") !== null || $("main .container") !== null) && $("footer .container") !== null);
  check("2. The intro paragraph is a .lead", () => has($("h1 + p"), "lead"));
  check("3. The form and the contact details are columns of one .row (form in a .col-lg-7, details .col-lg-5)", () => has(formCol, "col-lg-7") && has(section, "col-lg-5") && formCol.parentElement === section.parentElement && has(formCol.parentElement, "row"));
  check("4. On large screens the form comes first (left) even though it's second in the HTML (order-* classes)", () => innerWidth < 992 || formCol.getBoundingClientRect().left < section.getBoundingClientRect().left);
  check("5. Form fields use .form-control / .form-select, labels use .form-label", () => $$("#contact input:not([type=checkbox]), #contact textarea").every((c) => has(c, "form-control")) && has($("#c-topic"), "form-select") && $$("#contact label:not(.form-check-label)").every((l) => has(l, "form-label")));
  check("6. Name and email are side by side from 768px", () => (innerWidth >= 768) === sideBySide([$("#c-name").parentElement, $("#c-email").parentElement]));
  check("7. SL- is joined to the order number in an .input-group", () => has($("#c-order").parentElement, "input-group"));
  check("8. Every required field has an .invalid-feedback message, and the form has .needs-validation", () => has(form, "needs-validation") && $$("#contact [required]").every((c) => c.parentElement.querySelector(".invalid-feedback") !== null));
  check("9. The checkbox uses .form-check", () => has($("#c-copy").parentElement, "form-check") && has($("#c-copy"), "form-check-input"));
  check("10. The image is responsive and the table uses .table", () => has($("main img"), "img-fluid") && has($("main table"), "table"));
  check("11. The list has no bullets (.list-unstyled)", () => has($("section ul"), "list-unstyled"));
  check("12. The Send button is a primary button", () => has($("#contact [type=submit]"), "btn", "btn-primary"));
});
