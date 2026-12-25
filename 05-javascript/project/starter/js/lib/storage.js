// Saving the cart. saveCart/loadCart come from Session 3 task 03; the rest talks to localStorage.
export const KEY = "shoplite-cart";

export function saveCart(cart) {}

export function loadCart(text) {}

export function readCart() {
  // TODO: loadCart(localStorage.getItem(KEY)), inside try/catch
}

export function writeCart(cart) {
  // TODO: save it (try/catch), then tell the page:
  // document.dispatchEvent(new CustomEvent("cart:change", { detail: { cart } }));
}

export function readSetting(name, fallback = "") {
  // TODO: localStorage.getItem(`shoplite-${name}`) ?? fallback, inside try/catch
}

export function writeSetting(name, value) {
  // TODO
}
