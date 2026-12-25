// A disclosure menu: a button that shows and hides a list of links.
// The button's aria-expanded tells screen readers whether the menu is open.
const button = document.querySelector(".menu-button");
const menu = document.getElementById(button.getAttribute("aria-controls"));

function setOpen(open) {
  button.setAttribute("aria-expanded", String(open));
  menu.hidden = !open;
}

button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));

// Escape closes the menu and puts focus back on the button
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
    setOpen(false);
    button.focus();
  }
});

// Clicking or tabbing outside closes it
document.addEventListener("click", (event) => {
  if (!event.target.closest(".has-menu")) setOpen(false);
});
document.addEventListener("focusin", (event) => {
  if (!event.target.closest(".has-menu")) setOpen(false);
});
