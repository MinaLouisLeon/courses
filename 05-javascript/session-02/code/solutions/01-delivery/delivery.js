// Solution: Task 01
const NEAR = ["Cairo", "Alexandria", "Giza"];

export function deliveryFee(governorate, subtotal) {
  if (subtotal >= 1000) {
    return 0;
  } else if (NEAR.includes(governorate)) {
    return 60;
  } else {
    return 85;
  }
}

export function deliveryDays(governorate) {
  return NEAR.includes(governorate) ? "1–2" : "3–5";
}

export function statusMessage(status) {
  switch (status) {
    case "pending":
      return "We received your order.";
    case "packed":
      return "Your order is packed.";
    case "shipped":
      return "Your order is with the courier.";
    case "delivered":
      return "Delivered. Enjoy!";
    default:
      return "Unknown status";
  }
}
