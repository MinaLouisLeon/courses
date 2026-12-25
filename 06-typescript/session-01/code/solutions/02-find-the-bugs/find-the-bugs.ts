// Solution: Task 02
import type { Order, Product } from "./types.ts";

export const PRODUCTS: Product[] = [
  { id: "mouse", name: "Glide M2 wireless mouse", price: 350, stock: 42 },
  { id: "lamp", name: "Arc LED desk lamp", price: 650, stock: 8 },
  { id: "headphones", name: "Calm H5 noise-cancelling headphones", price: 2300, stock: 0 },
];

export function orderTotal(order: Order): number {
  let total = 0;
  for (const line of order.lines) {
    const product = PRODUCTS.find((p) => p.id === line.productId);
    if (product === undefined) continue;      // 1. find() can return undefined (a product removed from the shop)
    total += product.price * line.qty;        // 2. the property is qty, not quantity
  }
  return total;
}

export function isActive(order: Order): boolean {
  return order.status !== "cancelled";        // 3. spelling: the comparison could never be true
}

export function withDelivery(order: Order): number {
  const fee = orderTotal(order) >= 1000 ? 0 : 60;   // 4. "60" would join strings: 85060
  return orderTotal(order) + fee;
}

export function couponCode(order: Order): string {
  return order.coupon?.trim().toUpperCase() ?? "";  // 5. coupon is optional
}
