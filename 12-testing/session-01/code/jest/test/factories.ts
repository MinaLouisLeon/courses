// Test data builders: a valid order by default, and only what a test cares about is changed.
// A test that says anOrder({ status: "shipped" }) shows its one important detail; everything else is noise kept here.
import type { Order, OrderLine, ReturnLine } from "../src/returns/types.ts";

export const mouse = (change: Partial<OrderLine> = {}): OrderLine => ({
  id: "mouse", name: "Glide M2 wireless mouse", category: "Keyboards and mice", price: 350, qty: 2, returned: 0, ...change,
});
export const keyboard = (change: Partial<OrderLine> = {}): OrderLine => ({
  id: "keyboard", name: "Kx80 mechanical keyboard", category: "Keyboards and mice", price: 1450, qty: 1, returned: 0, ...change,
});
export const headphones = (change: Partial<OrderLine> = {}): OrderLine => ({
  id: "headphones", name: "Hush 700 headphones", category: "Audio", price: 2300, qty: 1, returned: 0, ...change,
});

export function anOrder(change: Partial<Order> = {}): Order {
  return {
    id: "SL-1001",
    status: "delivered",
    deliveredAt: "2026-12-01T10:00:00Z", // 12:00 in Cairo
    lines: [mouse(), keyboard()],
    discount: 0,
    deliveryFee: 85,
    payment: "card",
    ...change,
  };
}

export const aReturn = (change: Partial<ReturnLine> = {}): ReturnLine => ({ id: "mouse", qty: 1, reason: "changed-mind", opened: false, ...change });

/** Noon in Cairo on a calendar date: far from midnight, so the day is clear in every time zone's eyes. */
export const cairoNoon = (date: string) => new Date(`${date}T10:00:00Z`);
