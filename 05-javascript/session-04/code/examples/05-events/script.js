// Common events. Every handler receives an event object with details about what happened.
const log = document.getElementById("log");
const print = (...parts) => {
  log.textContent = (parts.join(" ") + "\n" + log.textContent).split("\n").slice(0, 12).join("\n");
};

// click (also fires for Enter and Space on a button: keyboard users get it for free)
let clicks = 0;
document.getElementById("add").addEventListener("click", (event) => {
  clicks++;
  document.getElementById("clicks").textContent = clicks;
  print("click on", event.target.id, "| detail (click count):", event.detail);
});

// Mouse events: mouseover/mouseout bubble; mouseenter/mouseleave don't (simpler for one element)
const hoverMe = document.getElementById("hover-me");
const tip = document.getElementById("tip");
hoverMe.addEventListener("mouseenter", () => { tip.hidden = false; print("mouseenter"); });
hoverMe.addEventListener("mouseleave", () => { tip.hidden = true; print("mouseleave"); });
// Hover doesn't exist on touch screens or for keyboard users: never hide important things behind it

// Keyboard: keydown with event.key ("ArrowUp", "Enter", "a", "Escape")
const qty = document.getElementById("qty");
qty.addEventListener("keydown", (event) => {
  print("keydown key =", JSON.stringify(event.key), "| code =", event.code, event.shiftKey ? "+ Shift" : "");
});

// input: every change while typing; change: when the value is committed (select, checkbox, leaving a text field)
qty.addEventListener("input", () => print("input →", qty.value));
document.getElementById("gov").addEventListener("change", (event) => print("change →", event.target.value));

// focus and blur (focusin/focusout bubble)
qty.addEventListener("focus", () => print("focus on quantity"));
qty.addEventListener("blur", () => print("blur: left quantity"));

// submit: stop the page from reloading with preventDefault, then handle it in JS
document.getElementById("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  print("submit prevented. Data:", JSON.stringify(Object.fromEntries(data)));
});

// Page events
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") print("Escape pressed anywhere on the page");
});
window.addEventListener("resize", () => print("resize:", innerWidth, "×", innerHeight));
// DOMContentLoaded: the HTML is parsed. Not needed with defer or type="module" scripts, which wait anyway
