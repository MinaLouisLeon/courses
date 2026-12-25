// Self-check helper for the Session 4 tasks. Results appear at the bottom of the page and in the console.
// A classic script (so double-clicking index.html works); everything lives inside window.SelfCheck.
window.SelfCheck = (() => {
const results = [];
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
  box.setAttribute("aria-labelledby", "checks-title");
  const passed = results.filter((r) => r.ok).length;
  const title = document.createElement("h2");
  title.id = "checks-title";
  title.textContent = `Checks: ${passed} of ${results.length} passed`;
  const list = document.createElement("ul");
  for (const r of results) {
    const li = document.createElement("li");
    li.className = r.ok ? "pass" : "fail";
    li.textContent = r.name + r.detail;
    list.append(li);
    console[r.ok ? "log" : "warn"](`${r.ok ? "PASS" : "FAIL"} ${r.name}${r.detail}`);
  }
  box.append(title, list);
  document.body.append(box);
}
return { check, report };
})();
