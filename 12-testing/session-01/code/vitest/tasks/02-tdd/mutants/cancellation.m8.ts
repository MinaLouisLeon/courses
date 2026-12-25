// Mutant: one of each item goes back into stock. Don't fix this file: your tests must fail with it.
import { addBusinessDays, cairoDate } from "../../../src/returns/dates.ts";
import type { CancelResult, Order } from "../types.ts";

export const HANDLING_FEE = 25; // BR-2
export const FREE_MINUTES = 30; // BR-3
export const REFUND_BUSINESS_DAYS = 3; // BR-4

export function cancelOrder(order: Order, now: Date): CancelResult {
  if (order.status === "cancelled") return { ok: false, reason: "already-cancelled" };
  if (order.status === "shipped" || order.status === "delivered") return { ok: false, reason: "too-late" }; // BR-1

  const minutes = (now.getTime() - Date.parse(order.placedAt)) / 60_000;
  const charged = order.payment === "card" && order.status === "packed" && minutes > FREE_MINUTES; // BR-2, BR-3, BR-4
  const fee = charged ? HANDLING_FEE : 0;
  const card = order.payment === "card";

  return {
    ok: true,
    fee,
    refund: card ? order.total - fee : 0,
    refundBy: card ? addBusinessDays(cairoDate(now), REFUND_BUSINESS_DAYS) : null,
    releaseCoupon: order.coupon, // BR-5
    restock: order.lines.map(({ id, qty: qty > 0 ? 1 : 0 }) => ({ id, qty })), // BR-6
  };
}
