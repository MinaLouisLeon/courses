/* global SelfCheck */
SelfCheck.run(({ check, $, $$, has, sideBySide }) => {
  const md = innerWidth >= 768;
  check("1. #product is a flex column on phones and a row from md, with a gap (d-flex flex-column flex-md-row gap-*)", () => has($("#product"), "d-flex", "flex-column", "flex-md-row") && /\bgap-\d/.test($("#product").className));
  check("2. " + (md ? "From 768px the photos (#media, col-md-5) are beside the details" : "Below 768px the photos are above the details"), () => md ? sideBySide([$("#media"), $("#info")]) && has($("#media"), "col-md-5") : $("#media").getBoundingClientRect().bottom <= $("#info").getBoundingClientRect().top + 1);
  check("3. #info takes the remaining width (flex-grow-1)", () => has($("#info"), "flex-grow-1"));
  const pic = $("#main-img")?.closest("picture");
  check("4. The main image is in a <picture> with a WebP <source> (400w and 800w) and sizes", () => { const s = pic?.querySelector("source[type='image/webp']"); return s !== null && s !== undefined && /400w/.test(s.srcset) && /800w/.test(s.srcset) && s.hasAttribute("sizes"); });
  check("5. The <img> is .img-fluid with srcset, sizes, width, height and a real alt text", () => { const i = $("#main-img"); return has(i, "img-fluid") && i.hasAttribute("srcset") && i.hasAttribute("sizes") && i.hasAttribute("width") && i.hasAttribute("height") && i.alt.trim().length > 3; });
  check("6. #thumbs is a flex row with a gap; the thumbnails are .img-thumbnail and lazy-loaded", () => has($("#thumbs"), "d-flex") && /\bgap-\d/.test($("#thumbs").className) && $$("#thumbs img").every((i) => has(i, "img-thumbnail") && i.getAttribute("loading") === "lazy"));
  check("7. #buy is a wrapping flex row, items centred, with a gap", () => has($("#buy"), "d-flex", "flex-wrap", "align-items-center") && /\bgap-\d/.test($("#buy").className));
  check("8. Add to cart is pushed to the end of the row (ms-auto)", () => has($("#add"), "ms-auto"));
  check("9. " + (md ? "From 768px the specifications show as the table" : "Below 768px the specifications show as the list"), () => {
    const t = $("#specs-table").getBoundingClientRect().height > 0, l = $("#specs-list").getBoundingClientRect().height > 0;
    return has($("#specs-table"), "d-none", "d-md-block") && has($("#specs-list"), "d-md-none") && (md ? t && !l : l && !t);
  });
  check("10. #map keeps a 16:9 ratio (.ratio .ratio-16x9)", () => { const r = $("#map").getBoundingClientRect(); return has($("#map"), "ratio", "ratio-16x9") && Math.abs(r.width / r.height - 16 / 9) < 0.05; });
  check("11. The iframe has a title and loading=\"lazy\"", () => { const f = $("#map iframe"); return f.title.trim().length > 0 && f.getAttribute("loading") === "lazy"; });
  check("12. The page doesn't scroll sideways", () => document.documentElement.scrollWidth <= innerWidth);
});
