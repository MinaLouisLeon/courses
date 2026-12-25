// Solution: Task 01. Every function returns a NEW array; nothing is changed in place.

export function addItem(cart, id, qty = 1) {
  const existing = cart.find((line) => line.id === id);
  if (existing) {
    return cart.map((line) => (line.id === id ? { ...line, qty: line.qty + qty } : line));
  }
  return [...cart, { id, qty }];
}

export function removeItem(cart, id) {
  return cart.filter((line) => line.id !== id);
}

export function setQty(cart, id, qty) {
  if (qty <= 0) return removeItem(cart, id);
  return cart.map((line) => (line.id === id ? { ...line, qty } : line));
}

export function cartCount(cart) {
  return cart.reduce((count, line) => count + line.qty, 0);
}

export function cartSubtotal(cart, prices) {
  return cart.reduce((sum, line) => sum + prices[line.id] * line.qty, 0);
}

export function cartLines(cart, prices) {
  return cart.map((line) => ({ ...line, price: prices[line.id], total: prices[line.id] * line.qty }));
}
