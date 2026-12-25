// Solution: Task 03
const PRICE = 350;
const qty = document.getElementById("qty");

function setQty(value) {
  const n = Math.min(5, Math.max(1, Math.trunc(Number(value)) || 1));
  qty.value = n;
  document.getElementById("line-total").textContent = `${(PRICE * n).toLocaleString("en-US")} EGP`;
}

document.getElementById("plus").addEventListener("click", () => setQty(Number(qty.value) + 1));
document.getElementById("minus").addEventListener("click", () => setQty(Number(qty.value) - 1));
qty.addEventListener("input", () => setQty(qty.value));

qty.addEventListener("keydown", (event) => {
  if (event.key === "+") {
    event.preventDefault();
    setQty(Number(qty.value) + 1);
  } else if (event.key === "-") {
    event.preventDefault();
    setQty(Number(qty.value) - 1);
  }
});

const fav = document.getElementById("fav");
fav.addEventListener("click", () => {
  const pressed = fav.getAttribute("aria-pressed") === "true";
  fav.setAttribute("aria-pressed", String(!pressed));
  fav.textContent = pressed ? "♡ Add to favourites" : "♥ In favourites";
});

const info = document.getElementById("info");
const tip = document.getElementById("tip");
const show = () => (tip.hidden = false);
const hide = () => (tip.hidden = true);
info.addEventListener("mouseenter", show);
info.addEventListener("focus", show);
info.addEventListener("mouseleave", hide);
info.addEventListener("blur", hide);

const colours = document.getElementById("colours");
colours.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-colour]");
  if (!button) return;
  for (const b of colours.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b === button));
  document.getElementById("chosen").textContent = button.dataset.colour;
});

document.getElementById("notify").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  document.getElementById("message").textContent = `We'll email you at ${form.elements.email.value}.`;
  form.reset();
});
