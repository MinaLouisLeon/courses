/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has }) => {
  const box = $("#summary");
  check("1. The box has a border, rounded corners (rounded-*), a shadow (shadow-*) and padding (p-*)", () => has(box, "border") && /\brounded(-\d)?\b/.test(box.className) && /\bshadow(-sm|-lg)?\b/.test(box.className) && /\bp-\d\b/.test(box.className));
  check("2. The box has an adaptive background (bg-body-tertiary or bg-body-secondary)", () => has(box, "bg-body-tertiary") || has(box, "bg-body-secondary"));
  const lines = [$("#line-1"), $("#line-2")];
  check("3. Each line is a flex row (d-flex), vertically centred (align-items-center) with a gap-*", () => lines.every((l) => has(l, "d-flex", "align-items-center") && /\bgap-\d\b/.test(l.className)));
  check("4. The product text takes the free space (flex-grow-1)", () => has($("#line-1-text"), "flex-grow-1") && has($("#line-2-text"), "flex-grow-1"));
  check("5. The images are small (about 4rem), rounded and don't squash (flex-shrink-0)", () => $$("#summary img").every((i) => i.getBoundingClientRect().width <= 80 && has(i, "flex-shrink-0") && /\brounded/.test(i.className)));
  check("6. No paragraph inside the lines has a bottom margin (mb-0)", () => $$("#line-1 p, #line-2 p").every((p) => getComputedStyle(p).marginBottom === "0px"));
  check("7. Delivery and total rows push their two texts apart (d-flex justify-content-between)", () => ["#delivery", "#total"].every((s) => has($(s), "d-flex", "justify-content-between")));
  check("8. \"Free\" is green (text-success) and the total row is bold (fw-bold)", () => has($("#delivery span:last-child"), "text-success") && has($("#total"), "fw-bold"));
  check("9. The checkout button is a full-width primary button with a lock icon (bi-lock or bi-lock-fill, aria-hidden)", () => has($("#checkout"), "btn", "btn-primary", "w-100") && $("#checkout i.bi")?.getAttribute("aria-hidden") === "true" && /bi-lock/.test($("#checkout i.bi").className));
  check("10. \"Secure checkout\" is small, muted and centred (small, text-body-secondary, text-center)", () => has($("#secure"), "small", "text-body-secondary", "text-center"));
  check("11. No <style> element and no style attributes except image sizes", () => $$("style").length === 0 && $$("#summary [style]").every((el) => el.tagName === "IMG"));
});
