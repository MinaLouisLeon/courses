// Small-screen menu (CSS course, milestone 2). Without JavaScript the header panel simply stays open.
document.documentElement.classList.add("js");
const toggle = document.querySelector(".menu-toggle");
const panel = document.getElementById(toggle.getAttribute("aria-controls"));

function setOpen(open) {
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setOpen(false);
    toggle.focus();
  }
});

// Close the panel when the screen becomes wide enough to show it anyway
matchMedia("(width >= 56rem)").addEventListener("change", () => setOpen(false));
