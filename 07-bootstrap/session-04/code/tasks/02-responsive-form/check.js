/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has, labelOf, sideBySide }) => {
  const md = innerWidth >= 768;
  check("1. #checkout is a .row with g-3 (gaps between fields in both directions)", () => has($("#checkout"), "row", "g-3"));
  check("2. First and last name: col-md-6 each", () => has($("#f-first"), "col-md-6") && has($("#f-last"), "col-md-6"));
  check("3. Email col-md-7, mobile col-md-5", () => has($("#f-email"), "col-md-7") && has($("#f-phone"), "col-md-5"));
  check("4. Street col-12; city col-md-5, governorate col-md-4, postcode col-md-3", () => has($("#f-street"), "col-12") && has($("#f-city"), "col-md-5") && has($("#f-gov"), "col-md-4") && has($("#f-post"), "col-md-3"));
  check("5. " + (md ? "From 768px first and last name are side by side, and city, governorate and postcode share a line" : "Below 768px every field is full width, one under another"), () => md
    ? sideBySide([$("#f-first"), $("#f-last")]) && sideBySide([$("#f-city"), $("#f-gov"), $("#f-post")])
    : $$("#checkout > [id^='f-']").every((f) => f.getBoundingClientRect().width >= $("#checkout").getBoundingClientRect().width - 30));
  check("6. The mobile number brings up the phone keypad (inputmode=\"tel\") and is in an .input-group with a \"+20\" .input-group-text", () => $("#phone").getAttribute("inputmode") === "tel" && $("#phone").closest(".input-group")?.querySelector(".input-group-text")?.textContent.trim() === "+20");
  check("7. Autocomplete tokens: given-name, family-name, email, tel-national, address-line1, address-level2, address-level1, postal-code", () =>
    [["first", "given-name"], ["last", "family-name"], ["email", "email"], ["phone", "tel-national"], ["street", "address-line1"], ["city", "address-level2"], ["gov", "address-level1"], ["postcode", "postal-code"]].every(([id, t]) => $("#" + id).getAttribute("autocomplete") === t));
  check("8. The postcode brings up the number keyboard (inputmode=\"numeric\")", () => $("#postcode").getAttribute("inputmode") === "numeric");
  check("9. Every control still has a visible label", () => $$("#checkout input, #checkout select").every((c) => labelOf(c).length > 0));
  check("10. #actions: d-grid on phones, d-md-flex with justify-content-md-end from md", () => has($("#actions"), "d-grid", "d-md-flex", "justify-content-md-end"));
  check("11. " + (md ? "From 768px the buttons are side by side at the end of the form" : "Below 768px both buttons are full width (easy to tap)"), () => {
    const a = $("#actions").getBoundingClientRect(), b = $("#back").getBoundingClientRect(), p = $("#place").getBoundingClientRect();
    return md ? sideBySide([$("#back"), $("#place")]) && a.right - p.right < 30 && p.width < a.width / 2 : b.width > a.width - 30 && p.width > a.width - 30;
  });
  check("12. The page doesn't scroll sideways", () => document.documentElement.scrollWidth <= innerWidth);
});
