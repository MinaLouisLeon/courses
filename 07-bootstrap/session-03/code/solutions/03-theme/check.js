/* global SelfCheck */
SelfCheck.run(({ check, $ }) => {
  const rgb = (s) => s.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const contrast = (a, b) => { const [x, y] = [lum(rgb(a)), lum(rgb(b))].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const css = (el, p) => getComputedStyle(el).getPropertyValue(p).trim();
  check("1. --bs-primary is #ff6b3d", () => css(document.documentElement, "--bs-primary").toLowerCase() === "#ff6b3d");
  check("2. --bs-primary-rgb is 255, 107, 61 (utilities like .text-primary use it)", () => css(document.documentElement, "--bs-primary-rgb").replace(/\s/g, "") === "255,107,61");
  const btn = $("#primary");
  check("3. The primary button's background is ShopLite orange", () => rgb(getComputedStyle(btn).backgroundColor).join() === "255,107,61");
  check("4. Its text has at least 4.5:1 contrast with the orange", () => contrast(getComputedStyle(btn).color, getComputedStyle(btn).backgroundColor) >= 4.5);
  check("5. A hover colour is set for the primary button (--bs-btn-hover-bg)", () => css(btn, "--bs-btn-hover-bg") !== "" && css(btn, "--bs-btn-hover-bg").toLowerCase() !== "#0b5ed7");
  check("6. The outline button's border is orange", () => rgb(getComputedStyle($("#outline")).borderTopColor).join() === "255,107,61");
  check("7. The outline button's text has at least 4.5:1 contrast with the page", () => contrast(getComputedStyle($("#outline")).color, getComputedStyle(document.body).backgroundColor) >= 4.5);
  check("8. Links are a darker orange with at least 4.5:1 contrast", () => { const c = rgb(getComputedStyle($("#link")).color); return c[0] > c[2] && contrast(getComputedStyle($("#link")).color, getComputedStyle(document.body).backgroundColor) >= 4.5; });
  check("9. Corners are rounder: --bs-border-radius is 0.75rem (the card's radius is 12px)", () => getComputedStyle($("#card")).borderTopLeftRadius === "12px");
  check("10. Only CSS variables were used (no hard-coded background-color or color rules)", () => !/[^-]\b(background-color|color)\s*:/.test($("style").textContent.replace(/--[\w-]+\s*:/g, "")));
});
