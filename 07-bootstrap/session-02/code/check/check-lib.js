// Self-check helper for the Bootstrap tasks. Results appear at the bottom of the page and in the console.
// A classic script, so double-clicking index.html works. Everything lives inside window.SelfCheck.
window.SelfCheck = (() => {
  const results = [];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const has = (el, ...classes) => el !== null && classes.every((c) => el.classList.contains(c));
  /** The visible label text for a form control (label[for], aria-label, or a wrapping label). */
  const labelOf = (control) => {
    if (control.id) {
      const label = document.querySelector(`label[for="${control.id}"]`);
      if (label) return label.textContent.trim();
    }
    return control.getAttribute("aria-label") ?? control.closest("label")?.textContent.trim() ?? "";
  };
  /** True when every element in the list starts at the same height (side by side). */
  const sideBySide = (els) => els.length > 1 && els.every((el) => Math.abs(el.getBoundingClientRect().top - els[0].getBoundingClientRect().top) < 2);

  function check(name, test) {
    let ok = false;
    let detail = "";
    try {
      ok = test() === true;
    } catch (error) {
      detail = ` (${error.message})`;
    }
    results.push({ name, ok, detail });
  }

  function report() {
    const box = document.createElement("section");
    box.id = "checks";
    box.className = "container my-5 p-3 border rounded-3";
    box.setAttribute("aria-labelledby", "checks-title");
    const passed = results.filter((r) => r.ok).length;
    const title = document.createElement("h2");
    title.id = "checks-title";
    title.className = "h5";
    title.textContent = `Checks: ${passed} of ${results.length} passed`;
    const list = document.createElement("ul");
    list.className = "list-unstyled mb-0";
    for (const r of results) {
      const li = document.createElement("li");
      li.className = r.ok ? "text-success" : "text-danger";
      li.textContent = `${r.ok ? "✓" : "✗"} ${r.name}${r.detail}`;
      list.append(li);
      console[r.ok ? "log" : "warn"](`${r.ok ? "PASS" : "FAIL"} ${r.name}${r.detail}`);
    }
    box.append(title, list);
    document.body.append(box);
    window.SelfCheck.done = true;
  }

  // Run after everything (including Bootstrap's JavaScript) has loaded
  function run(fn) {
    window.addEventListener("load", () => {
      fn({ check, $, $$, has, labelOf, sideBySide });
      report();
    });
  }

  return { run, results, done: false };
})();
