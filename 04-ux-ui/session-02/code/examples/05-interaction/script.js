// Interaction demos. Plain JavaScript: you'll learn this properly in the JavaScript course.
const add = document.querySelector("#add");
const status = document.querySelector("#status");

add.addEventListener("click", () => {
  if (add.getAttribute("aria-disabled") === "true") return;
  add.setAttribute("aria-disabled", "true");
  add.innerHTML = '<span class="spinner" aria-hidden="true"></span> Adding…';
  status.textContent = "";
  setTimeout(() => {
    add.removeAttribute("aria-disabled");
    add.textContent = "Add to cart";
    status.textContent = "✓ Added: Glide M2 wireless mouse. Cart: 1 item, 350 EGP.";
  }, 900);
});

// Undo instead of a confirmation dialog
const undoStatus = document.querySelector("#undo-status");
let removed = null;
document.querySelector("#cart").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  const item = button.closest("li");
  removed = { item, next: item.nextElementSibling, parent: item.parentElement };
  item.remove();
  undoStatus.innerHTML = `Removed ${item.querySelector("span").textContent}. <button class="link" type="button" id="undo">Undo</button>`;
  document.querySelector("#undo").focus();
});
undoStatus.addEventListener("click", (event) => {
  if (event.target.id !== "undo" || !removed) return;
  removed.parent.insertBefore(removed.item, removed.next);
  removed.item.querySelector("button").focus();
  undoStatus.textContent = "Restored.";
  removed = null;
});

// Validate on blur (when leaving the field), clear the error as soon as it's fixed
const phone = document.querySelector("#phone");
const phoneError = document.querySelector("#phone-error");
const validPhone = (value) => /^[0-9 +]{10,16}$/.test(value.trim()) && value.replace(/\D/g, "").length >= 10;
phone.addEventListener("blur", () => {
  if (phone.value && !validPhone(phone.value)) {
    phone.setAttribute("aria-invalid", "true");
    phoneError.textContent = "Enter at least 10 digits, for example 010 1234 5678.";
  }
});
phone.addEventListener("input", () => {
  if (phone.getAttribute("aria-invalid") === "true" && validPhone(phone.value)) {
    phone.removeAttribute("aria-invalid");
    phoneError.textContent = "";
  }
});

// Response times
const bar = document.querySelector("#bar");
const timeStatus = document.querySelector("#time-status");
document.querySelectorAll("[data-wait]").forEach((button) => {
  button.addEventListener("click", () => {
    const ms = Number(button.dataset.wait);
    timeStatus.textContent = "";
    if (button.hasAttribute("data-progress")) {
      bar.hidden = false;
      bar.value = 0;
      const start = performance.now();
      const tick = () => {
        const pct = Math.min(100, ((performance.now() - start) / ms) * 100);
        bar.value = pct;
        bar.textContent = `${Math.round(pct)}%`;
        if (pct < 100) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    setTimeout(() => {
      bar.hidden = true;
      timeStatus.textContent = `Done after ${ms / 1000} s.`;
    }, ms);
  });
});
