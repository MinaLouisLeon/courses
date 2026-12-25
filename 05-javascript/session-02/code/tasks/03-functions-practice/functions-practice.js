// Task 03: function practice. Use the kind of function given in each comment. Run:  node --test

// 1. Function declaration: lineTotal(price, qty = 1) → price × qty
export function lineTotal(price, qty) {
  // TODO (and add the default for qty)
}

// 2. Arrow function: applyDiscount(amount, percent) → amount minus percent%, rounded to a whole number
export const applyDiscount = undefined; // TODO

// 3. Rest parameter: cartSubtotal(...lineTotals) → the sum of all the numbers (0 if none)
export function cartSubtotal() {
  // TODO
}

// 4. Loop: installments(total, months) → an array of monthly amounts, all whole numbers,
//    the first months get the extra pounds so the sum is exactly the total.
//    installments(1000, 3) → [334, 333, 333]
export function installments(total, months) {
  // TODO
}

// 5. Closure: makeOrderNumbers(prefix) → a function; each call returns the next number:
//    const next = makeOrderNumbers("SL-"); next() → "SL-1", next() → "SL-2"
export function makeOrderNumbers(prefix) {
  // TODO
}
