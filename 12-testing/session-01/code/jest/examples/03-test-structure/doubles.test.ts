// The five kinds of test double, each replacing one collaborator of requestReturn (src/returns/service.ts).
import { describe, expect, it, jest } from "@jest/globals";
import { requestReturn, type Mailer, type OrderStore, type ReturnStore } from "../../src/returns/service.ts";
import { aReturn, anOrder, cairoNoon } from "../../test/factories.ts";
import type { Order } from "../../src/returns/types.ts";

// A FAKE: a real, simpler implementation (in memory instead of MongoDB)
class InMemoryOrders implements OrderStore {
  private readonly orders: Order[];
  constructor(orders: Order[]) {
    this.orders = orders;
  }
  async find(id: string) {
    return this.orders.find((o) => o.id === id) ?? null;
  }
}

describe("test doubles", () => {
  // A STUB: returns a fixed answer. The clock always says 10 December
  const clock = { now: () => cairoNoon("2026-12-10") };

  it("a dummy fills a parameter the test never reaches", async () => {
    const dummy = {} as ReturnStore & Mailer; // not-found returns before saving or emailing
    const result = await requestReturn({ orders: new InMemoryOrders([]), returns: dummy, mailer: dummy, clock }, "SL-1", "a@b.c", { lines: [aReturn()] });
    expect(result).toEqual({ status: "not-found" });
  });

  it("a spy records how it was called, and the test checks the calls", async () => {
    const mailer = { send: jest.fn<Mailer["send"]>(async () => {}) };
    const returns = { save: jest.fn<ReturnStore["save"]>(async () => "R-7") };
    await requestReturn({ orders: new InMemoryOrders([anOrder()]), returns, mailer, clock }, "SL-1001", "salma@example.com", { lines: [aReturn()] });

    expect(mailer.send).toHaveBeenCalledTimes(1);
    expect(mailer.send.mock.calls[0]?.[0]).toMatchObject({ to: "salma@example.com", subject: "Return R-7 for order SL-1001" });
  });

  it("a mock is told what to expect and what to do: here, fail once", async () => {
    const mailer: Mailer = { send: jest.fn<Mailer["send"]>().mockRejectedValueOnce(new Error("SMTP down")) };
    const returns = { save: jest.fn(async () => "R-8") };
    const result = await requestReturn({ orders: new InMemoryOrders([anOrder()]), returns, mailer, clock }, "SL-1001", "s@example.com", { lines: [aReturn()] });
    expect(result).toMatchObject({ status: "accepted", emailSent: false });
  });

  it("spyOn watches a real object's method without replacing what it does", () => {
    const orders = new InMemoryOrders([anOrder()]);
    const find = jest.spyOn(orders, "find");
    void orders.find("SL-1001");
    expect(find).toHaveBeenCalledWith("SL-1001");
    find.mockRestore(); // put the original back
  });
});
