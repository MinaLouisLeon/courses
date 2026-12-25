// Task 01: a pure cart. A cart is an array of lines: [{ id: "mouse", qty: 2 }, ...]
// Rule: NEVER change the cart that was passed in. Return a new array (map, filter, spread).
// The tests freeze the input, so push, splice or line.qty++ will fail.   Run:  node --test

// addItem(cart, id, qty = 1): add a line, or increase the qty if the id is already there
export function addItem(cart, id, qty = 1) {
  // TODO: find, then map (existing) or spread (new)
}

// removeItem(cart, id): every line except that id
export function removeItem(cart, id) {
  // TODO: filter
}

// setQty(cart, id, qty): change the qty; 0 or less removes the line
export function setQty(cart, id, qty) {
  // TODO
}

// cartCount(cart): the total number of items (sum of qty)
export function cartCount(cart) {
  // TODO: reduce
}

// cartSubtotal(cart, prices): prices is an object like { mouse: 350, lamp: 650 }
export function cartSubtotal(cart, prices) {
  // TODO: reduce with prices[line.id]
}

// cartLines(cart, prices): [{ id, qty, price, total }] for showing the cart
export function cartLines(cart, prices) {
  // TODO: map
}
