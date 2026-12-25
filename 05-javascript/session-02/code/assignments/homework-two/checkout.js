// Homework two: checkout helpers. Read README.md, write the three exported functions, run:  node --test

export function couponDiscount(code, subtotal) {
  // TODO
}

export function checkoutSummary({ subtotal, governorate, coupon = "" }) {
  // TODO: return { subtotal, discount, delivery, total, cashOnDelivery }
}

export function receiptLines(summary) {
  // TODO: return an array of strings
}
