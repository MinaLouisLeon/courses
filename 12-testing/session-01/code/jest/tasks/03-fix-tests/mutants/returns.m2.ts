// Mutant: the window starts on the UTC day, not Cairo's. Don't fix this file: your tests must fail with it.
// ShopLite's returns policy (docs/returns/FEATURE.md). Every rule here traces to a business rule (BR-…) there.
import { addBusinessDays, addDays, cairoDate, daysBetween } from "../../../src/returns/dates.ts";
import type { Order, Refund, ReturnCheck, ReturnProblem, ReturnRequest } from "../../../src/returns/types.ts";

export const RETURN_WINDOW_DAYS = 14; // BR-1
export const REFUND_BUSINESS_DAYS = 7; // BR-7
const HYGIENE_CATEGORIES = new Set(["Audio"]); // BR-4: opened earphones and headphones

/** The last day a return can be requested (YYYY-MM-DD, Cairo): the delivery date plus 14 days (BR-1). */
export function returnDeadline(deliveredAt: string): string {
  return addDays(new Date(deliveredAt).toISOString().slice(0, 10), RETURN_WINDOW_DAYS);
}

/** Can this request be accepted now? Lists every problem, not just the first (BR-1 to BR-5). */
export function checkReturn(order: Order, request: ReturnRequest, now: Date): ReturnCheck {
  const problems: ReturnProblem[] = [];
  if (request.lines.length === 0) problems.push({ code: "empty-request" });

  if (order.status !== "delivered" || !order.deliveredAt) {
    problems.push({ code: "not-delivered" }); // BR-2
  } else {
    const deadline = returnDeadline(order.deliveredAt);
    if (daysBetween(cairoDate(now), deadline) < 0) problems.push({ code: "window-closed", deadline }); // BR-1
  }

  for (const line of request.lines) {
    const bought = order.lines.find((l) => l.id === line.id);
    if (!bought) {
      problems.push({ code: "unknown-item", id: line.id });
      continue;
    }
    const allowed = bought.qty - bought.returned; // BR-3
    if (line.qty < 1 || line.qty > allowed) problems.push({ code: "too-many", id: line.id, allowed });
    if (HYGIENE_CATEGORIES.has(bought.category) && line.opened && line.reason === "changed-mind") {
      problems.push({ code: "hygiene", id: line.id }); // BR-4
    }
  }

  if (problems.length > 0) return { ok: false, problems };
  return { ok: true, deadline: returnDeadline(order.deliveredAt!) };
}

/** How much is refunded, how, and by when, for an accepted request (BR-5 to BR-7). */
export function refundFor(order: Order, request: ReturnRequest, approvedOn: string): Refund {
  const subtotal = order.lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const items = request.lines.reduce((sum, r) => {
    const line = order.lines.find((l) => l.id === r.id)!;
    return sum + line.price * r.qty;
  }, 0);
  // BR-5: the coupon discount is shared in proportion to price, rounded to the nearest pound
  const discount = subtotal === 0 ? 0 : Math.round((order.discount * items) / subtotal);
  // BR-6: delivery is refunded only when every returned unit was our mistake
  // (every() is true for an empty list, so an empty request must be ruled out first)
  const ourMistake = request.lines.length > 0 && request.lines.every((r) => r.reason === "faulty" || r.reason === "wrong-item");
  const delivery = ourMistake ? order.deliveryFee : 0;
  return {
    items,
    discount,
    delivery,
    total: items - discount + delivery,
    method: order.payment === "card" ? "card" : "wallet", // BR-7: cash on delivery is refunded to a mobile wallet
    by: addBusinessDays(approvedOn, REFUND_BUSINESS_DAYS),
  };
}
