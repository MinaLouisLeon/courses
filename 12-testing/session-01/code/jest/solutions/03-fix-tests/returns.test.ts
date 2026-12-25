// Task 03, a solution. What changed, and why:
// - Fixed dates everywhere (no new Date() / Date.now()): the same result on any day and in any time zone.
// - A fresh order per test from test/factories.ts: no test changes data another one uses, so any order works.
// - Literal expected values, worked out by hand from the rules, never computed the way the code computes them.
// - No jest.mock of dates.ts: the refund date rule (business days) is now really tested.
// - Exact assertions (toEqual / exact numbers), and the boundaries: day 14 vs 15, Cairo midnight, Friday/Saturday,
//   with examples that tell a right rule from a wrong one.
// - Names that say what's checked.
import { describe, expect, it } from "@jest/globals";
import { checkReturn, refundFor, returnDeadline } from "../../src/returns/returns.ts";
import { aReturn, anOrder, cairoNoon, headphones, mouse } from "../../test/factories.ts";

describe("the return window", () => {
  it("accepts a return on the 14th day after delivery", () => {
    expect(checkReturn(anOrder(), { lines: [aReturn()] }, cairoNoon("2026-12-15")).ok).toBe(true);
  });

  it("refuses it on the 15th day, giving the last day", () => {
    expect(checkReturn(anOrder(), { lines: [aReturn()] }, cairoNoon("2026-12-16"))).toEqual({
      ok: false,
      problems: [{ code: "window-closed", deadline: "2026-12-15" }],
    });
  });

  it("counts from the delivery day in Cairo, even just after midnight there", () => {
    expect(returnDeadline("2026-12-01T22:30:00Z")).toBe("2026-12-16"); // 00:30 on 2 December in Cairo
  });
});

describe("what can be returned", () => {
  it("refuses an order that hasn't been delivered", () => {
    const order = anOrder({ status: "shipped", deliveredAt: null });
    expect(checkReturn(order, { lines: [aReturn()] }, cairoNoon("2026-12-05"))).toEqual({ ok: false, problems: [{ code: "not-delivered" }] });
  });

  it("allows only what was bought and not already returned", () => {
    const order = anOrder({ lines: [mouse({ qty: 2, returned: 1 })] });
    expect(checkReturn(order, { lines: [aReturn({ qty: 2 })] }, cairoNoon("2026-12-05"))).toEqual({
      ok: false,
      problems: [{ code: "too-many", id: "mouse", allowed: 1 }],
    });
    expect(checkReturn(order, { lines: [aReturn({ qty: 1 })] }, cairoNoon("2026-12-05")).ok).toBe(true);
  });

  it("refuses opened headphones returned for a change of mind", () => {
    const order = anOrder({ lines: [headphones()] });
    const request = { lines: [aReturn({ id: "headphones", opened: true })] };
    expect(checkReturn(order, request, cairoNoon("2026-12-05"))).toEqual({ ok: false, problems: [{ code: "hygiene", id: "headphones" }] });
  });

  it("accepts unopened headphones returned for a change of mind", () => {
    const order = anOrder({ lines: [headphones()] });
    expect(checkReturn(order, { lines: [aReturn({ id: "headphones", opened: false })] }, cairoNoon("2026-12-05")).ok).toBe(true);
  });
});

describe("the refund", () => {
  it("subtracts the item's share of the discount, rounded to the nearest pound", () => {
    const refund = refundFor(anOrder({ discount: 200 }), { lines: [aReturn()] }, "2026-12-10"); // 200 × 350 / 2,150 = 32.6
    expect(refund).toMatchObject({ items: 350, discount: 33, delivery: 0, total: 317 });
  });

  it("refunds delivery when every returned item is faulty", () => {
    const refund = refundFor(anOrder(), { lines: [aReturn({ reason: "faulty" }), aReturn({ id: "keyboard", reason: "faulty" })] }, "2026-12-10");
    expect(refund.delivery).toBe(85);
  });

  it("keeps the delivery fee when any returned item is a change of mind", () => {
    const refund = refundFor(anOrder(), { lines: [aReturn({ reason: "faulty" }), aReturn({ id: "keyboard", reason: "changed-mind" })] }, "2026-12-10");
    expect(refund.delivery).toBe(0);
  });

  it("must pay within 7 business days, skipping Fridays and Saturdays", () => {
    // Wednesday → Sunday. (Thursday 24 December would end on 4 January with a Sat–Sun weekend too: choose examples
    // whose answer changes if the rule is wrong.)
    expect(refundFor(anOrder(), { lines: [aReturn()] }, "2026-12-23").by).toBe("2027-01-03");
  });
});
