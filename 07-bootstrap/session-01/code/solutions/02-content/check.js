/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has }) => {
  const img = $("main img");
  check("1. The image is responsive (.img-fluid): it never overflows its column", () => has(img, "img-fluid") && img.getBoundingClientRect().width <= img.parentElement.getBoundingClientRect().width + 1);
  check("2. The image has rounded corners (.rounded)", () => has(img, "rounded"));
  check("3. The description is a .lead paragraph", () => has($("h1 + p"), "lead"));
  check("4. The price is large and bold (an fs-* and a fw-* class)", () => /\bfs-\d\b/.test($("h1 + p + p").className) && /\bfw-(bold|semibold)\b/.test($("h1 + p + p").className));
  const tables = $$("main table");
  check("5. Both tables have .table", () => tables.length === 2 && tables.every((t) => has(t, "table")));
  check("6. The specifications table is striped (.table-striped)", () => has(tables[0], "table-striped"));
  check("7. The delivery table scrolls sideways on small screens (inside .table-responsive)", () => has(tables[1].parentElement, "table-responsive"));
  check("8. The delivery table has a light header row (.table-light on <thead>)", () => has($("thead"), "table-light"));
  check("9. The quote is a <figure> with a .blockquote and a .blockquote-footer caption", () => has($("figure > blockquote"), "blockquote") && has($("figure > figcaption"), "blockquote-footer") && $("figcaption").textContent.includes("Omar"));
  check("10. The h1 is sized down with a heading class (.h2, .h3...) so it fits the column", () => /\bh[1-6]\b/.test($("h1").className));
});
