import { describe, expect, it } from "@jest/globals";
import { checkReturn, refundFor, returnDeadline } from "./returns.ts";
import { aReturn, anOrder, cairoNoon, headphones, keyboard, mouse } from "../../test/factories.ts";

describe("checkReturn: the return window (BR-1)", () => {
  it("[RET-01] accepts a return on the 14th day after delivery", () => {
    const result = checkReturn(anOrder(), { lines: [aReturn()] }, cairoNoon("2026-12-15"));
    expect(result).toEqual({ ok: true, deadline: "2026-12-15" });
  });

  it("[RET-02] refuses a return on the 15th day, saying which day was the last", () => {
    const result = checkReturn(anOrder(), { lines: [aReturn()] }, cairoNoon("2026-12-16"));
    expect(result).toEqual({ ok: false, problems: [{ code: "window-closed", deadline: "2026-12-15" }] });
  });

  it("[RET-03] counts days in Cairo: delivered at 00:30 on 2 December can be returned on 16 December", () => {
    const order = anOrder({ deliveredAt: "2026-12-01T22:30:00Z" });
    expect(returnDeadline(order.deliveredAt!)).toBe("2026-12-16");
    const lateEvening = new Date("2026-12-16T20:00:00Z"); // 22:00 in Cairo, already the 17th in some zones
    expect(checkReturn(order, { lines: [aReturn()] }, lateEvening).ok).toBe(true);
  });
});

describe("checkReturn: what can be returned (BR-2 to BR-4)", () => {
  it.each(["pending", "packed", "shipped", "cancelled"] as const)("[RET-04] refuses an order that is %s", (status) => {
    const order = anOrder({ status, deliveredAt: null });
    expect(checkReturn(order, { lines: [aReturn()] }, cairoNoon("2026-12-02"))).toEqual({ ok: false, problems: [{ code: "not-delivered" }] });
  });

  it("[RET-05] refuses more than was bought and not yet returned", () => {
    const order = anOrder({ lines: [mouse({ qty: 2, returned: 1 })] });
    const result = checkReturn(order, { lines: [aReturn({ qty: 2 })] }, cairoNoon("2026-12-05"));
    expect(result).toEqual({ ok: false, problems: [{ code: "too-many", id: "mouse", allowed: 1 }] });
  });

  it("[RET-05] accepts exactly the quantity that's left", () => {
    const order = anOrder({ lines: [mouse({ qty: 2, returned: 1 })] });
    expect(checkReturn(order, { lines: [aReturn({ qty: 1 })] }, cairoNoon("2026-12-05")).ok).toBe(true);
  });

  it("refuses a quantity below 1", () => {
    const result = checkReturn(anOrder(), { lines: [aReturn({ qty: 0 })] }, cairoNoon("2026-12-05"));
    expect(result.ok).toBe(false);
  });

  it("[RET-06] refuses an item that isn't in the order", () => {
    const result = checkReturn(anOrder(), { lines: [aReturn({ id: "lamp" })] }, cairoNoon("2026-12-05"));
    expect(result).toEqual({ ok: false, problems: [{ code: "unknown-item", id: "lamp" }] });
  });

  it("[RET-07] refuses opened headphones returned for a change of mind", () => {
    const order = anOrder({ lines: [headphones()] });
    const request = { lines: [aReturn({ id: "headphones", opened: true, reason: "changed-mind" })] };
    expect(checkReturn(order, request, cairoNoon("2026-12-05"))).toEqual({ ok: false, problems: [{ code: "hygiene", id: "headphones" }] });
  });

  it.each([
    { opened: true, reason: "faulty" },
    { opened: true, reason: "wrong-item" },
    { opened: false, reason: "changed-mind" },
  ] as const)("[RET-07] accepts headphones that are opened: $opened, reason: $reason", ({ opened, reason }) => {
    const order = anOrder({ lines: [headphones()] });
    const request = { lines: [aReturn({ id: "headphones", opened, reason })] };
    expect(checkReturn(order, request, cairoNoon("2026-12-05")).ok).toBe(true);
  });

  it("allows opened items of other categories for a change of mind", () => {
    const request = { lines: [aReturn({ opened: true })] };
    expect(checkReturn(anOrder(), request, cairoNoon("2026-12-05")).ok).toBe(true);
  });

  it("[RET-08] lists every problem at once", () => {
    const order = anOrder({ lines: [mouse({ qty: 1 }), keyboard()] });
    const request = { lines: [aReturn({ qty: 3 }), aReturn({ id: "lamp" })] };
    const result = checkReturn(order, request, cairoNoon("2026-12-20"));
    expect(result).toEqual({
      ok: false,
      problems: [
        { code: "window-closed", deadline: "2026-12-15" },
        { code: "too-many", id: "mouse", allowed: 1 },
        { code: "unknown-item", id: "lamp" },
      ],
    });
  });

  it("refuses an empty request", () => {
    expect(checkReturn(anOrder(), { lines: [] }, cairoNoon("2026-12-05"))).toEqual({ ok: false, problems: [{ code: "empty-request" }] });
  });
});

describe("refundFor (BR-5 to BR-7)", () => {
  it("[RET-09] subtracts the returned items' share of the coupon discount, rounded to the pound", () => {
    const order = anOrder({ discount: 200 }); // 2 × 350 + 1,450 = 2,150
    const refund = refundFor(order, { lines: [aReturn()] }, "2026-12-10");
    expect(refund).toMatchObject({ items: 350, discount: 33, total: 317 });
  });

  it("[RET-09] refunds the full price when the order had no discount", () => {
    expect(refundFor(anOrder(), { lines: [aReturn({ qty: 2 })] }, "2026-12-10")).toMatchObject({ items: 700, discount: 0, total: 700 });
  });

  it.each([
    [["faulty"], 85],
    [["wrong-item"], 85],
    [["faulty", "wrong-item"], 85],
    [["faulty", "changed-mind"], 0],
    [["changed-mind"], 0],
  ] as const)("[RET-10] refunds delivery for reasons %j: %i EGP", (reasons, delivery) => {
    const lines = reasons.map((reason, i) => aReturn({ id: i === 0 ? "mouse" : "keyboard", reason }));
    expect(refundFor(anOrder(), { lines }, "2026-12-10").delivery).toBe(delivery);
  });

  it("[RET-10] adds the refunded delivery to the total", () => {
    const refund = refundFor(anOrder(), { lines: [aReturn({ reason: "faulty" })] }, "2026-12-10");
    expect(refund.total).toBe(350 + 85);
  });

  it("[RET-11] refunds cards to the card and cash on delivery to a mobile wallet", () => {
    const request = { lines: [aReturn()] };
    expect(refundFor(anOrder({ payment: "card" }), request, "2026-12-10").method).toBe("card");
    expect(refundFor(anOrder({ payment: "cod" }), request, "2026-12-10").method).toBe("wallet");
  });

  it("[RET-12] must pay within 7 business days of approval", () => {
    expect(refundFor(anOrder(), { lines: [aReturn()] }, "2026-12-24").by).toBe("2027-01-04");
  });
});
