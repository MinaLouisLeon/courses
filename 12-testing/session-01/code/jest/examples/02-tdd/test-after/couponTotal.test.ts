// Tests written by reading the code above: they check what it does, so they pass, and they confirm its bug.
// A test written from the spec first ("Given a 1,500 subtotal, When SAVE200, Then 1,500") would have failed.
import { describe, expect, it } from "@jest/globals";
import { couponTotal } from "./couponTotal.ts";

describe("couponTotal (tests written after the code)", () => {
  it("takes 10% off with WELCOME10", () => {
    expect(couponTotal(1000, "WELCOME10")).toBe(900);
  });

  it("takes 200 off with SAVE200", () => {
    expect(couponTotal(1500, "SAVE200")).toBe(1300); // ✗ wrong by the spec, but "matches the code"
  });

  it("changes nothing without a coupon", () => {
    expect(couponTotal(1500, null)).toBe(1500);
  });
});
