// Seven common mistakes, all in one file. They pass on most days on most computers, which is why they survive.
// Skipped by default; see them fail:   SHOW_BAD=1 npx vitest run examples/04-best-practices
// Linux/macOS also:  SHOW_BAD=1 TZ=America/Los_Angeles npx vitest run examples/04-best-practices
import { describe, expect, it, jest } from "@jest/globals";
import * as returns from "../../src/returns/returns.ts";
import { cairoDate } from "../../src/returns/dates.ts";
import type { Order } from "../../src/returns/types.ts";

// ✗ 1. Shared, mutable test data: one test changes it, the next depends on the change
const order: Order = {
  id: "SL-1001", status: "delivered", deliveredAt: new Date().toISOString(), // ✗ 2. "now", a different value every run
  lines: [{ id: "mouse", name: "Mouse", category: "Keyboards and mice", price: 350, qty: 2, returned: 0 }],
  discount: 200, deliveryFee: 85, payment: "card",
};

(process.env.SHOW_BAD ? describe : describe.skip)("returns (badly tested)", () => {
  it("test 1", () => { // ✗ 3. A name that says nothing: when it fails, what broke?
    order.status = "shipped";
    expect(returns.checkReturn(order, { lines: [{ id: "mouse", qty: 1, reason: "faulty", opened: false }] }, new Date()).ok).toBe(false);
  });

  it("accepts a return today", () => {
    // ✗ 1 again: passes only if "test 1" didn't run first; fails when the order is shuffled
    expect(returns.checkReturn(order, { lines: [{ id: "mouse", qty: 1, reason: "faulty", opened: false }] }, new Date()).ok).toBe(true);
  });

  it("computes the deadline", () => {
    // ✗ 4. Re-implements the code in the test, with the computer's time zone: wrong near midnight in Cairo
    const local = new Date(order.deliveredAt!);
    local.setDate(local.getDate() + 14);
    expect(returns.returnDeadline(order.deliveredAt!)).toBe(local.toISOString().slice(0, 10));
  });

  it("refund", () => {
    // ✗ 5. No assertion: it can only fail by crashing. Coverage counts these lines as tested
    const refund = returns.refundFor(order, { lines: [{ id: "mouse", qty: 1, reason: "faulty", opened: false }] }, cairoDate(new Date()));
    console.log(refund);
  });

  it("calls refundFor", () => {
    // ✗ 6. Tests how it's built, not what it does: rename or inline the function and this fails though nothing broke
    const spy = jest.spyOn(returns, "refundFor");
    returns.refundFor(order, { lines: [] }, "2026-12-10");
    expect(spy).toHaveBeenCalled();
  });

  it("refunds everything correctly", () => {
    // ✗ 7. Ten things at once: the first failure hides the rest, and "correctly" says nothing
    const r = returns.refundFor(order, { lines: [{ id: "mouse", qty: 2, reason: "faulty", opened: false }] }, "2026-12-24");
    expect(r.items).toBeGreaterThan(0);
    expect(r.total).toBeTruthy(); // ✗ too weak: any positive number passes
    expect(r).toMatchSnapshot(); // ✗ a snapshot nobody reads approves whatever comes out
  });
});
