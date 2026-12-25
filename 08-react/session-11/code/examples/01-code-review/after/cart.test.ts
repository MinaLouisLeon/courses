import { describe, expect, it } from "vitest";
import { formatEGP, shippingFor, subtotalOf } from "./cart.ts";

describe("cart rules", () => {
  it("adds up price × quantity, ignoring unknown products", () => {
    expect(subtotalOf([{ id: "lamp", qty: 2 }, { id: "hub", qty: 1 }, { id: "sofa", qty: 3 }])).toBe(2200);
  });
  it("charges 60 EGP below 1,000 EGP, nothing from 1,000 or for an empty cart", () => {
    expect(shippingFor(999)).toBe(60);
    expect(shippingFor(1000)).toBe(0);
    expect(shippingFor(0)).toBe(0);
  });
  it("formats pounds", () => {
    expect(formatEGP(2200)).toBe("2,200 EGP");
  });
});
