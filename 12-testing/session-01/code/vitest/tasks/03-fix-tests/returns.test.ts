// Task 03: these tests pass on the computer of whoever wrote them. Make them trustworthy (see README.md).
import { describe, expect, it, vi } from "vitest";
import { checkReturn, refundFor, returnDeadline } from "../../src/returns/returns.ts";
import type { Order } from "../../src/returns/types.ts";

vi.mock("../../src/returns/dates.ts", async (importOriginal) => {
  const real = await importOriginal<typeof import("../../src/returns/dates.ts")>();
  return { ...real, addBusinessDays: () => "2027-01-04" };
});

const today = new Date();
const order: Order = {
  id: "SL-1001",
  status: "delivered",
  deliveredAt: new Date(Date.now() - 10 * 86_400_000).toISOString(),
  lines: [
    { id: "mouse", name: "Glide M2 wireless mouse", category: "Keyboards and mice", price: 350, qty: 2, returned: 0 },
    { id: "headphones", name: "Hush 700 headphones", category: "Audio", price: 2300, qty: 1, returned: 0 },
  ],
  discount: 200,
  deliveryFee: 85,
  payment: "card",
};

describe("returns", () => {
  it("works", () => {
    expect(checkReturn(order, { lines: [{ id: "mouse", qty: 1, reason: "changed-mind", opened: false }] }, today).ok).toBe(true);
  });

  it("deadline", () => {
    const d = new Date(order.deliveredAt!);
    d.setDate(d.getDate() + 14);
    expect(returnDeadline(order.deliveredAt!)).toBe(d.toISOString().slice(0, 10));
  });

  it("not delivered", () => {
    order.status = "shipped";
    expect(checkReturn(order, { lines: [{ id: "mouse", qty: 1, reason: "changed-mind", opened: false }] }, today).ok).toBe(false);
  });

  it("too many", () => {
    order.status = "delivered";
    expect(checkReturn(order, { lines: [{ id: "mouse", qty: 5, reason: "changed-mind", opened: false }] }, today).ok).toBe(false);
  });

  it("headphones", () => {
    expect(checkReturn(order, { lines: [{ id: "headphones", qty: 1, reason: "changed-mind", opened: false }] }, today).ok).toBe(true);
  });

  it("refund", () => {
    const refund = refundFor(order, { lines: [{ id: "mouse", qty: 1, reason: "faulty", opened: false }] }, "2026-12-24");
    expect(refund).toBeDefined();
    expect(refund.by).toBe("2027-01-04");
  });

  it("refund total", () => {
    const refund = refundFor(order, { lines: [{ id: "mouse", qty: 1, reason: "changed-mind", opened: false }] }, "2026-12-24");
    expect(refund.total).toBeGreaterThan(0);
  });
});
