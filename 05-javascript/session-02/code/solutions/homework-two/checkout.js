// Homework two solution
const NEAR = ["Cairo", "Alexandria", "Giza"];
const COD_LIMIT = 5000;

const egp = (amount) => `${amount.toLocaleString("en-US")} EGP`;

export function couponDiscount(code, subtotal) {
  switch (code.trim().toUpperCase()) {
    case "WELCOME10":
      return Math.round(subtotal * 0.1);
    case "SAVE200":
      return subtotal >= 1000 ? 200 : 0;
    default:
      return 0;
  }
}

function deliveryFee(governorate, amount, coupon) {
  if (coupon.trim().toUpperCase() === "FREESHIP") return 0;
  if (amount >= 1000) return 0;
  return NEAR.includes(governorate) ? 60 : 85;
}

export function checkoutSummary({ subtotal, governorate, coupon = "" }) {
  const discount = couponDiscount(coupon, subtotal);
  const delivery = deliveryFee(governorate, subtotal - discount, coupon);
  const total = subtotal - discount + delivery;
  return { subtotal, discount, delivery, total, cashOnDelivery: total <= COD_LIMIT };
}

export function receiptLines(summary) {
  const lines = [`Subtotal: ${egp(summary.subtotal)}`];
  if (summary.discount > 0) lines.push(`Discount: -${egp(summary.discount)}`);
  lines.push(`Delivery: ${summary.delivery === 0 ? "free" : egp(summary.delivery)}`);
  lines.push(`Total: ${egp(summary.total)}`);
  lines.push(`Cash on delivery: ${summary.cashOnDelivery ? "yes" : "no"}`);
  return lines;
}
