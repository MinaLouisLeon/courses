/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has, sideBySide }) => {
  const form = $("#register");
  const controls = $$("#register input:not([type=checkbox]), #register select");
  check("1. The form is a grid (.row with g-*) and has .needs-validation", () => has(form, "row", "needs-validation") && /\bg-\d\b/.test(form.className));
  check("2. Text inputs have .form-control and the select has .form-select", () => controls.every((c) => c.matches("select") ? has(c, "form-select") : has(c, "form-control")));
  check("3. Full name uses a floating label (.form-floating, label after the input, a placeholder)", () => { const f = $("#full-name").parentElement; return has(f, "form-floating") && $("#full-name").nextElementSibling?.matches("label") && $("#full-name").placeholder !== ""; });
  check("4. +20 is joined to the mobile input in an .input-group (.input-group-text)", () => has($("#mobile").parentElement, "input-group") && has($("#mobile").previousElementSibling, "input-group-text"));
  check("5. Every field is in a column (.col-12 or .col-md-6), and every label has .form-label, .form-check-label or a floating label", () =>
    controls.every((c) => c.closest(".col-12, .col-md-6") !== null) && $$("#register label").every((l) => has(l, "form-label") || has(l, "form-check-label") || has(l.parentElement, "form-floating")));
  check("6. Mobile and email are side by side from 768px (" + (innerWidth >= 768 ? "they should be now" : "stacked now") + ")", () => (innerWidth >= 768) === sideBySide([$("#mobile").closest("[class*=col]"), $("#email").closest("[class*=col]")]));
  check("7. \"At least 8 characters\" is .form-text and linked with aria-describedby", () => { const help = $("#" + $("#password").getAttribute("aria-describedby")); return has(help, "form-text") && help.textContent.includes("8"); });
  check("8. The offers checkbox is a switch (.form-switch, role=\"switch\")", () => has($("#offers").closest(".form-check"), "form-switch") && $("#offers").getAttribute("role") === "switch");
  check("9. Both checkboxes use .form-check / .form-check-input", () => $$("#register [type=checkbox]").every((c) => has(c, "form-check-input") && has(c.parentElement, "form-check")));
  check("10. Every required field has an .invalid-feedback message", () => $$("#register [required]").every((c) => (c.closest(".input-group, .form-floating, .form-check, [class*=col]")?.querySelector(".invalid-feedback") ?? null) !== null));
  check("11. The button is a full-width primary button (.btn .btn-primary .w-100)", () => has($("#register [type=submit]"), "btn", "btn-primary", "w-100"));
});
