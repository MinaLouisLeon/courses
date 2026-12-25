import { describe, expect, it } from "vitest";
import { assertProduct, isGovernorate, parseCart, parseProducts, ValidationError } from "./validate.ts";

const good = { id: "lamp", name: "Arc LED desk lamp", price: 650, was: 750, stock: 8 };

describe("isGovernorate", () => {
  it("accepts only the list", () => {
    expect(["Cairo", "Aswan"].every(isGovernorate)).toBe(true);
    expect([" Cairo", "cairo", "Paris", 3, null].some(isGovernorate)).toBe(false);
  });
});

describe("assertProduct", () => {
  it("passes a valid product", () => {
    expect(() => assertProduct(good, 1)).not.toThrow();
    expect(() => assertProduct({ ...good, was: null, stock: 0 }, 1)).not.toThrow();
  });
  it.each([
    [null, "Product 2: is not an object"],
    [{ ...good, id: "" }, "Product 2: needs an id"],
    [{ ...good, name: 5 }, "Product 2: needs a name"],
    [{ ...good, price: "650" }, "Product 2: needs a positive price"],
    [{ ...good, price: 0 }, "Product 2: needs a positive price"],
    [{ ...good, was: "750" }, "Product 2: was must be a number or null"],
    [{ ...good, stock: 2.5 }, "Product 2: stock must be a whole number"],
    [{ ...good, stock: -1 }, "Product 2: stock must be a whole number"],
  ])("rejects %j", (value, message) => {
    expect(() => assertProduct(value, 2)).toThrow(new ValidationError(message));
  });
});

describe("parseProducts", () => {
  it("keeps good items and reports bad ones", () => {
    const { products, issues } = parseProducts([good, { ...good, id: "x", price: "1" }, { ...good, id: "hub" }]);
    expect(products.map((p) => p.id)).toEqual(["lamp", "hub"]);
    expect(issues).toEqual(["Product 2: needs a positive price"]);
  });
  it("handles a non-array", () => {
    expect(parseProducts({ products: [] })).toEqual({ products: [], issues: ["Expected a list of products"] });
  });
});

describe("parseCart", () => {
  it("never throws, keeps valid lines", () => {
    expect(parseCart(null)).toEqual([]);
    expect(parseCart("{bad")).toEqual([]);
    expect(parseCart('{"id":"lamp"}')).toEqual([]);
    expect(parseCart('[{"id":"lamp","qty":2},{"id":"x","qty":9},{"qty":1},{"id":"hub","qty":"1"}]')).toEqual([{ id: "lamp", qty: 2 }]);
  });
});
