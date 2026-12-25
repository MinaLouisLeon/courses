// Task 01, part 1 solution.
import { describe, expect, it } from "@jest/globals";
import { applyCoupon, shippingFor, subtotal } from "../../src/lib/cart.ts";

describe("subtotal", () => {
  it("adds price × quantity for every line", () => {
    expect(subtotal([{ id: "lamp", qty: 2 }, { id: "hub", qty: 1 }])).toBe(2 * 650 + 900);
  });
  it("is 0 for an empty cart", () => {
    expect(subtotal([])).toBe(0);
  });
});

describe("shippingFor", () => {
  it("charges 60 EGP below 1,000 EGP", () => {
    expect(shippingFor(350)).toBe(60);
    expect(shippingFor(999)).toBe(60);
  });
  it("is free from exactly 1,000 EGP", () => {
    expect(shippingFor(1000)).toBe(0); // the boundary is where bugs hide
    expect(shippingFor(2300)).toBe(0);
  });
});

describe("applyCoupon", () => {
  it("takes 10% off with SAVE10, in any case and with spaces", () => {
    expect(applyCoupon(1650, "SAVE10")).toEqual({ discount: 165 });
    expect(applyCoupon(1650, "  save10 ")).toEqual({ discount: 165 });
  });
  it("reports an unknown code", () => {
    expect(applyCoupon(1000, "FREE")).toEqual({ discount: 0, error: "Unknown coupon" });
  });
});
