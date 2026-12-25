// The same behaviour tested well. Compare each test with its numbered mistake in bad.test.ts.
import { describe, expect, it } from "@jest/globals";
import { checkReturn, refundFor, returnDeadline } from "../../src/returns/returns.ts";
import { aReturn, anOrder, cairoNoon } from "../../test/factories.ts";

describe("returns (well tested)", () => {
  // ✓ 1, 2. Each test builds its own data, with fixed dates
  it("refuses a return for an order that hasn't been delivered", () => {
    const order = anOrder({ status: "shipped", deliveredAt: null });
    expect(checkReturn(order, { lines: [aReturn()] }, cairoNoon("2026-12-05")).ok).toBe(false);
  });

  // ✓ 3. The name is the requirement: it reads as a sentence in the report
  it("accepts a delivered order's return within the window", () => {
    expect(checkReturn(anOrder(), { lines: [aReturn()] }, cairoNoon("2026-12-05")).ok).toBe(true);
  });

  // ✓ 4. A literal expected value, worked out by hand from the rule, not computed the way the code computes it
  it("ends the window 14 Cairo days after delivery, even just after midnight", () => {
    expect(returnDeadline("2026-12-01T22:30:00Z")).toBe("2026-12-16");
  });

  // ✓ 5, 7. A real assertion with exact values; one behaviour per test
  it("refunds two faulty mice and the delivery fee, minus their share of the discount", () => {
    const order = anOrder({ discount: 200 }); // subtotal 2,150
    const refund = refundFor(order, { lines: [aReturn({ qty: 2, reason: "faulty" })] }, "2026-12-24");
    expect(refund).toEqual({ items: 700, discount: 65, delivery: 85, total: 720, method: "card", by: "2027-01-04" });
  });

  // ✓ 6. Only the result is checked, so the code can be restructured freely
  it("refunds nothing for an empty request", () => {
    expect(refundFor(anOrder(), { lines: [] }, "2026-12-10")).toMatchObject({ items: 0, total: 0 });
  });
});
