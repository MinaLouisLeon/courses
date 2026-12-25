// Task 02: find the bugs. This file was converted from JavaScript and given types, and now  tsc  reports
// five errors. Each one is a real bug that the JavaScript version had. Fix them (change the code, not the types).
import type { Order, Product } from "./types.ts";

export const PRODUCTS: Product[] = [
  { id: "mouse", name: "Glide M2 wireless mouse", price: 350, stock: 42 },
  { id: "lamp", name: "Arc LED desk lamp", price: 650, stock: 8 },
  { id: "headphones", name: "Calm H5 noise-cancelling headphones", price: 2300, stock: 0 },
];

// Bug hunt 1 and 2
export function orderTotal(order: Order): number {
  let total = 0;
  for (const line of order.lines) {
    const product = PRODUCTS.find((p) => p.id === line.productId);
    total += product.price * line.quantity;
  }
  return total;
}

// Bug hunt 3
export function isActive(order: Order): boolean {
  return order.status !== "canceled";
}

// Bug hunt 4: the result must be a number of EGP
export function withDelivery(order: Order): number {
  const fee = orderTotal(order) >= 1000 ? 0 : "60";
  return orderTotal(order) + fee;
}

// Bug hunt 5
export function couponCode(order: Order): string {
  return order.coupon.trim().toUpperCase();
}
