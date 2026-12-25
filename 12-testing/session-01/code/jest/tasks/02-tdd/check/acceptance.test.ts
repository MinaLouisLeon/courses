// The acceptance check for Task 02: these examples must pass on YOUR cancellation.ts. Read them only once you are done.
// npm run task tasks/02-tdd runs them after your own tests. Don't change this file.
import { describe, expect, it } from "@jest/globals";
import { cancelOrder } from "../cancellation.ts";
import type { Order } from "../types.ts";

const placed = "2026-12-21T08:00:00Z"; // Monday, 10:00 in Cairo
const minutesLater = (minutes: number) => new Date(Date.parse(placed) + minutes * 60_000);
const anOrder = (change: Partial<Order> = {}): Order => ({
  id: "SL-1042", status: "pending", placedAt: placed, total: 1800, payment: "card", coupon: null,
  lines: [{ id: "mouse", qty: 2 }, { id: "keyboard", qty: 1 }], ...change,
});

describe("cancelOrder", () => {
  it("[CAN-01] cancels a pending order free of charge", () => {
    expect(cancelOrder(anOrder(), minutesLater(120))).toMatchObject({ ok: true, fee: 0, refund: 1800 });
  });

  it("[CAN-02] keeps a 25 EGP handling fee for a packed order", () => {
    expect(cancelOrder(anOrder({ status: "packed" }), minutesLater(120))).toMatchObject({ ok: true, fee: 25 });
  });

  it.each([
    [5, 0],
    [30, 0],
    [31, 25],
  ])("[CAN-03] a packed order cancelled %i minutes after ordering pays %i EGP", (minutes, fee) => {
    expect(cancelOrder(anOrder({ status: "packed" }), minutesLater(minutes))).toMatchObject({ ok: true, fee });
  });

  it.each(["shipped", "delivered"] as const)("[CAN-04] refuses a %s order with too-late", (status) => {
    expect(cancelOrder(anOrder({ status }), minutesLater(5))).toEqual({ ok: false, reason: "too-late" });
  });

  it("[CAN-05] refuses an order that's already cancelled", () => {
    expect(cancelOrder(anOrder({ status: "cancelled" }), minutesLater(5))).toEqual({ ok: false, reason: "already-cancelled" });
  });

  it("[CAN-06] refunds a card payment minus the fee", () => {
    expect(cancelOrder(anOrder({ status: "packed" }), minutesLater(120))).toMatchObject({ refund: 1775 });
  });

  it("[CAN-07] refunds within 3 business days, skipping Friday and Saturday", () => {
    const thursday = new Date("2026-12-24T10:00:00Z");
    expect(cancelOrder(anOrder({ placedAt: "2026-12-24T09:00:00Z" }), thursday)).toMatchObject({ refundBy: "2026-12-29" });
    expect(cancelOrder(anOrder(), minutesLater(60))).toMatchObject({ refundBy: "2026-12-24" }); // Monday → Thursday
  });

  it("[CAN-08] charges and refunds nothing for cash on delivery", () => {
    const result = cancelOrder(anOrder({ status: "packed", payment: "cod" }), minutesLater(120));
    expect(result).toMatchObject({ ok: true, fee: 0, refund: 0, refundBy: null });
  });

  it("[CAN-09] releases the coupon so it can be used again", () => {
    expect(cancelOrder(anOrder({ coupon: "WELCOME10" }), minutesLater(5))).toMatchObject({ releaseCoupon: "WELCOME10" });
    expect(cancelOrder(anOrder(), minutesLater(5))).toMatchObject({ releaseCoupon: null });
  });

  it("[CAN-10] puts every item back in stock", () => {
    expect(cancelOrder(anOrder(), minutesLater(5))).toMatchObject({ restock: [{ id: "mouse", qty: 2 }, { id: "keyboard", qty: 1 }] });
  });
});
