// Task 01: delivery rules. Write the three functions, then run:  node --test
// Use if / else if / else or switch. Export each function (the tests import them).

const NEAR = ["Cairo", "Alexandria", "Giza"];

// deliveryFee(governorate, subtotal)
//   0 if subtotal is 1000 or more; otherwise 60 for Cairo, Alexandria and Giza; otherwise 85.
export function deliveryFee(governorate, subtotal) {
  // TODO
}

// deliveryDays(governorate)
//   "1–2" for the three near governorates, "3–5" for all others.  (Note: the dash is "–", an en dash)
export function deliveryDays(governorate) {
  // TODO
}

// statusMessage(status)  — use switch
//   "pending" → "We received your order."   "packed" → "Your order is packed."
//   "shipped" → "Your order is with the courier."   "delivered" → "Delivered. Enjoy!"
//   anything else → "Unknown status"
export function statusMessage(status) {
  // TODO
}
