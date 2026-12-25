// @ts-check
// Step 1 of a migration: keep the JavaScript, add JSDoc types and // @ts-check. The editor (and tsc, with allowJs)
// now checks this file.   node examples/07-migrating/cart-legacy.js

/** @typedef {import("../types.ts").CartLine} CartLine */

/**
 * Adds one of a product to the cart (at most 5).
 * @param {CartLine[]} lines
 * @param {string} id
 * @returns {CartLine[]}
 */
export function addOne(lines, id) {
  const line = lines.find((l) => l.id === id);
  if (!line) return [...lines, { id, qty: 1 }];
  return lines.map((l) => (l.id === id ? { ...l, qty: Math.min(5, l.qty + 1) } : l));
}

/** @param {CartLine[]} lines */
export function count(lines) {
  return lines.reduce((sum, l) => sum + l.qty, 0);
}

// addOne(lines, 42);   // with // @ts-check: Argument of type 'number' is not assignable to parameter of type 'string'

console.log(count(addOne(addOne([], "lamp"), "lamp")));
