// The use case with its collaborators replaced by test doubles: a fake order store, a spy mailer, a stub clock.
import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import { requestReturn, type Mailer, type ReturnStore, type ReturnsDeps } from "./service.ts";
import { aReturn, anOrder, cairoNoon } from "../../test/factories.ts";
import type { Order } from "./types.ts";

function setup(orders: Order[] = [anOrder()], today = "2026-12-10") {
  const saved: unknown[] = [];
  const deps = {
    orders: { find: async (id: string) => orders.find((o) => o.id === id) ?? null }, // a fake: works, in memory
    returns: { save: jest.fn<ReturnStore["save"]>(async (record) => (saved.push(record), `R-${saved.length}`)) }, // a spy with a fake inside
    mailer: { send: jest.fn<Mailer["send"]>(async () => {}) }, // a spy: records calls, does nothing
    clock: { now: () => cairoNoon(today) }, // a stub: a fixed answer
  } satisfies ReturnsDeps;
  return { deps, saved };
}

describe("requestReturn", () => {
  let t: ReturnType<typeof setup>;
  beforeEach(() => {
    t = setup();
  });

  it("[RET-13] saves an accepted return once and emails the customer the details", async () => {
    const result = await requestReturn(t.deps, "SL-1001", "salma@example.com", { lines: [aReturn()] });

    expect(result).toMatchObject({ status: "accepted", returnId: "R-1", refund: { total: 350 }, emailSent: true });
    expect(t.deps.returns.save).toHaveBeenCalledTimes(1);
    expect(t.deps.mailer.send).toHaveBeenCalledTimes(1);
    expect(t.deps.mailer.send).toHaveBeenCalledWith({
      to: "salma@example.com",
      subject: "Return R-1 for order SL-1001",
      text: "We'll refund 350 EGP to your card by 2026-12-21.",
    });
  });

  it("[RET-13] records when the return was made, from the clock", async () => {
    await requestReturn(t.deps, "SL-1001", "salma@example.com", { lines: [aReturn()] });
    expect(t.saved[0]).toMatchObject({ orderId: "SL-1001", createdAt: "2026-12-10T10:00:00.000Z" });
  });

  it("[RET-14] saves nothing and sends nothing when the request is refused", async () => {
    const { deps } = setup([anOrder({ status: "shipped", deliveredAt: null })]);
    const result = await requestReturn(deps, "SL-1001", "salma@example.com", { lines: [aReturn()] });

    expect(result).toEqual({ status: "rejected", problems: [{ code: "not-delivered" }] });
    expect(deps.returns.save).not.toHaveBeenCalled();
    expect(deps.mailer.send).not.toHaveBeenCalled();
  });

  it("[RET-14] answers not-found for an order that doesn't exist", async () => {
    const result = await requestReturn(t.deps, "SL-9999", "salma@example.com", { lines: [aReturn()] });
    expect(result).toEqual({ status: "not-found" });
    expect(t.deps.mailer.send).not.toHaveBeenCalled();
  });

  it("[RET-13] keeps the return when the email fails, and says so (UC-1, exception 7a)", async () => {
    t.deps.mailer.send.mockRejectedValueOnce(new Error("SMTP down"));
    const result = await requestReturn(t.deps, "SL-1001", "salma@example.com", { lines: [aReturn()] });
    expect(result).toMatchObject({ status: "accepted", emailSent: false });
    expect(t.deps.returns.save).toHaveBeenCalledTimes(1);
  });
});
