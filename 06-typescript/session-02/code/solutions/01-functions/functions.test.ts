import { test } from "node:test";
import assert from "node:assert/strict";
import { formatPrice, addItem, total, getProduct, inStock, PRODUCTS } from "./functions.ts";

test("formatPrice defaults to EGP", () => {
  assert.equal(formatPrice(1450), "1,450 EGP");
  assert.equal(formatPrice(20, "USD"), "20 USD");
});
test("addItem returns a new cart", () => {
  const cart = Object.freeze([Object.freeze({ id: "mouse", qty: 1 })]);
  assert.deepEqual(addItem(cart, "mouse"), [{ id: "mouse", qty: 2 }]);
  assert.deepEqual(addItem(cart, "lamp", 3), [{ id: "mouse", qty: 1 }, { id: "lamp", qty: 3 }]);
});
test("total with discounts, never below 0", () => {
  const cart = [{ id: "mouse", qty: 2 }, { id: "lamp", qty: 1 }];
  assert.equal(total(cart, PRODUCTS), 1350);
  assert.equal(total(cart, PRODUCTS, 100, 50), 1200);
  assert.equal(total(cart, PRODUCTS, 5000), 0);
});
test("getProduct overloads", () => {
  assert.equal(getProduct(PRODUCTS, "lamp")?.price, 650);
  assert.equal(getProduct(PRODUCTS, "nope"), undefined);
  assert.deepEqual(getProduct(PRODUCTS, ["lamp", "nope", "mouse"]).map((p) => p.id), ["lamp", "mouse"]);
});
test("inStock", () => {
  assert.deepEqual(PRODUCTS.filter(inStock).map((p) => p.id), ["mouse", "keyboard", "lamp"]);
});
