// Unit tests for pure functions: describe, it, expect and the most used matchers.
import { describe, expect, it } from "@jest/globals";
import { applyCoupon, isEgyptianMobile, shippingFor, subtotal } from "../../src/lib/cart.ts";

describe("subtotal", () => {
  it("adds price × quantity for every line", () => {
    expect(subtotal([{ id: "lamp", qty: 2 }, { id: "mouse", qty: 1 }])).toBe(1650);
  });
  it("is 0 for an empty cart and ignores unknown products", () => {
    expect(subtotal([])).toBe(0);
    expect(subtotal([{ id: "sofa", qty: 3 }])).toBe(0);
  });
});

describe("shippingFor", () => {
  // it.each runs the same test for every row of a table
  it.each([
    [0, 0],
    [350, 60],
    [999, 60],
    [1000, 0], // the boundary: exactly 1,000 is free
    [2300, 0],
  ])("for %i EGP is %i EGP", (amount, fee) => {
    expect(shippingFor(amount)).toBe(fee);
  });
});

describe("applyCoupon", () => {
  it("takes 10% off with SAVE10, ignoring case and spaces", () => {
    expect(applyCoupon(1650, " save10 ")).toEqual({ discount: 165 });
  });
  it("rounds to whole pounds", () => {
    expect(applyCoupon(655, "SAVE10").discount).toBe(66);
  });
  it("reports unknown codes", () => {
    expect(applyCoupon(1000, "FREE")).toEqual({ discount: 0, error: "Unknown coupon" });
    expect(applyCoupon(1000, "FREE")).toHaveProperty("error");
  });
});

describe("isEgyptianMobile", () => {
  it("accepts 010, 011, 012 and 015 numbers, with spaces", () => {
    expect(isEgyptianMobile("010 1234 5678")).toBe(true);
    expect(isEgyptianMobile("01512345678")).toBeTruthy();
  });
  it("rejects the rest", () => {
    for (const phone of ["01312345678", "0101234567", "+201012345678", ""]) {
      expect(isEgyptianMobile(phone)).toBe(false);
    }
  });
});
