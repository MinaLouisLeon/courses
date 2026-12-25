// addEventListener in depth
const log = document.getElementById("log");
const print = (...parts) => (log.textContent = parts.join(" ") + "\n" + log.textContent);

// 1. Bubbling: an event starts at the target, then travels UP through every ancestor
for (const id of ["outer", "inner", "btn"]) {
  document.getElementById(id).addEventListener("click", (event) => {
    print(`bubble: ${id} heard it (target = ${event.target.id || event.target.nodeName}, currentTarget = ${event.currentTarget.id})`);
  });
}
// Capture phase: listeners with { capture: true } run on the way DOWN, before the target
document.getElementById("outer").addEventListener("click", () => print("capture: outer (first!)"), { capture: true });

// stopPropagation stops the journey (use rarely: other code may need the event)
document.getElementById("inner").addEventListener("dblclick", (event) => {
  event.stopPropagation();
  print("dblclick stopped at inner");
});

// 2. Event delegation: ONE listener on the parent handles every child, even ones added later
const swatches = document.getElementById("swatches");
swatches.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-colour]");
  if (!button) return;                       // a click on the list but not on a button
  for (const b of swatches.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b === button));
  print("delegation: chose", button.dataset.colour);
});
document.getElementById("add-swatch").addEventListener("click", () => {
  const li = document.createElement("li");
  li.innerHTML = '<button type="button" data-colour="orange">Orange</button>';   // fixed markup
  swatches.append(li);
  print("added Orange: it works with no new listener");
});

// 3. Options: once
document.getElementById("once").addEventListener("click", () => print("once: you won't see this again"), { once: true });

// 4. Removing listeners: keep a reference to the same function, or use an AbortController
function onKey(event) { print("keydown:", event.key); }
document.addEventListener("keydown", onKey);
const controller = new AbortController();
window.addEventListener("resize", () => print("resize"), { signal: controller.signal });
document.getElementById("stop").addEventListener("click", () => {
  document.removeEventListener("keydown", onKey);   // must be the same function
  controller.abort();                                // removes every listener added with this signal
  print("stopped listening to keydown and resize");
});

// 5. Custom events: your own event names (ShopLite uses "cart:change")
document.addEventListener("cart:change", (event) => print("custom event, count =", event.detail.count));
document.dispatchEvent(new CustomEvent("cart:change", { detail: { count: 3 } }));

// 6. In a normal function listener, this === event.currentTarget; arrow functions don't have their own this
