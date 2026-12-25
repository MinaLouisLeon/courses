// The pure cart. Start from your Session 3 task 01 solution, then add the milestone extras below.
export const MAX_QTY = 5;

export function addItem(cart, id, qty = 1) {
  // TODO (never more than MAX_QTY of one product)
}

export function removeItem(cart, id) {
  // TODO
}

export function setQty(cart, id, qty) {
  // TODO (0 or less removes; cap at MAX_QTY)
}

// New: put a removed line back at its old index, for "Undo". Tip: toSpliced
export function restoreItem(cart, line, index) {
  // TODO
}

export function cartCount(cart) {
  // TODO
}

export function cartSubtotal(cart, prices) {
  // TODO
}

// New: [{ id, qty, product, total }], skipping ids that aren't in products any more
export function cartLines(cart, products) {
  // TODO
}
