import { describe, expect, it } from "vitest";
import * as checkout from "./checkout.ts";

const products = [{ id: "lamp", price: 650 }, { id: "mouse", price: 350 }];
const lines = [{ id: "lamp", qty: 2 }, { id: "mouse", qty: 1 }, { id: "gone", qty: 1 }];

describe("calc (the old API) still works", () => {
  it("matches the original results", () => {
    expect(checkout.calc(lines, products, "Cairo", "CAIRO15", "cod")).toEqual({ t: 1650, d: 248, del: 0, f: 10, total: 1412 });
    expect(checkout.calc([{ id: "mouse", qty: 1 }], products, "Aswan", null, "wallet")).toEqual({ t: 350, d: 0, del: 85, f: 4, total: 439 });
  });
});

describe("the new functions", () => {
  const api = checkout as unknown as Record<string, (...args: unknown[]) => unknown>;
  it("subtotal skips unknown products", () => {
    expect(api.subtotal?.(lines, products)).toBe(1650);
  });
  it("discount", () => {
    expect(api.discount?.(1000, "WELCOME10", "Aswan")).toBe(100);
    expect(api.discount?.(1000, "CAIRO15", "Cairo")).toBe(150);
    expect(api.discount?.(1000, "CAIRO15", "Giza")).toBe(0);
    expect(api.discount?.(1000, null, "Cairo")).toBe(0);
  });
  it("deliveryFee", () => {
    expect([api.deliveryFee?.(999, "Giza"), api.deliveryFee?.(999, "Gharbia"), api.deliveryFee?.(1000, "Aswan")]).toEqual([60, 85, 0]);
  });
  it("paymentFee", () => {
    expect([api.paymentFee?.(500, "card"), api.paymentFee?.(500, "cod"), api.paymentFee?.(550, "wallet")]).toEqual([0, 10, 6]);
  });
  it("orderSummary", () => {
    expect(api.orderSummary?.(lines, products, "Cairo", "WELCOME10", "card")).toEqual({
      subtotal: 1650, discount: 165, delivery: 0, paymentFee: 0, total: 1485,
    });
  });
});
