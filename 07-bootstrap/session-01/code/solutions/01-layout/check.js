/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has, sideBySide }) => {
  check("1. The header's content is inside a .container", () => $("header .container") !== null);
  check("2. The hero section's content is inside a .container, and the h1 has .display-5", () => $("main > section:first-child .container") !== null && has($("h1"), "display-5"));
  check("3. The hero's link looks like a big primary button (.btn .btn-primary .btn-lg)", () => has($("main > section:first-child a"), "btn", "btn-primary", "btn-lg"));
  const why = $$("main > section:nth-child(2) h3").map((h) => h.parentElement);
  check("4. The three \"Why ShopLite\" items are columns in a .row", () => why.length === 3 && why.every((d) => d.parentElement.classList.contains("row")));
  check("5. Each item is .col-md-4 (stacked on phones, three across from 768px)", () => why.every((d) => d.classList.contains("col-md-4")));
  check("6. At this window width the items are " + (innerWidth >= 768 ? "side by side" : "stacked"), () => (innerWidth >= 768) === sideBySide(why));
  const main = $("main > section:nth-child(3) h2")?.parentElement;
  check("7. \"New this week\" is .col-lg-8 and the aside is .col-lg-4, in a .row", () => has(main, "col-lg-8") && has($("aside"), "col-lg-4") && main.parentElement === $("aside").parentElement && has(main.parentElement, "row"));
  check("8. The rows have gutters (a g-* class)", () => $$(".row").length >= 2 && $$(".row").every((r) => [...r.classList].some((c) => /^g[xy]?-\d$/.test(c))));
  check("9. Spacing utilities: every <section> has py-* or pb-* or pt-*", () => $$("main > section").every((s) => /\bp[ytb]-\d\b/.test(s.className)));
  check("10. The footer's content is inside a .container", () => $("footer .container") !== null);
});
