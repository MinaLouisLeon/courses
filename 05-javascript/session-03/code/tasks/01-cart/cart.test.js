import { test } from "node:test";
import assert from "node:assert/strict";
import { addItem, removeItem, setQty, cartCount, cartSubtotal, cartLines } from "./cart.js";

const PRICES = { mouse: 350, lamp: 650, hub: 900 };

test("addItem adds a new line with qty 1", () => {
  assert.deepEqual(addItem([], "mouse"), [{ id: "mouse", qty: 1 }]);
});
test("addItem increases the qty of an existing line", () => {
  assert.deepEqual(addItem([{ id: "mouse", qty: 1 }], "mouse"), [{ id: "mouse", qty: 2 }]);
});
test("addItem accepts a qty", () => {
  assert.deepEqual(addItem([{ id: "lamp", qty: 1 }], "mouse", 3), [{ id: "lamp", qty: 1 }, { id: "mouse", qty: 3 }]);
});
test("addItem does not change the original cart", () => {
  const cart = Object.freeze([Object.freeze({ id: "mouse", qty: 1 })]);
  assert.deepEqual(addItem(cart, "mouse"), [{ id: "mouse", qty: 2 }]);
  assert.deepEqual(addItem(cart, "lamp"), [{ id: "mouse", qty: 1 }, { id: "lamp", qty: 1 }]);
  assert.deepEqual(cart, [{ id: "mouse", qty: 1 }]);
});
test("removeItem removes a line", () => {
  const cart = Object.freeze([{ id: "mouse", qty: 1 }, { id: "lamp", qty: 2 }]);
  assert.deepEqual(removeItem(cart, "mouse"), [{ id: "lamp", qty: 2 }]);
  assert.deepEqual(removeItem(cart, "nope"), cart);
});
test("setQty changes the qty; 0 or less removes the line", () => {
  const cart = Object.freeze([Object.freeze({ id: "mouse", qty: 1 }), Object.freeze({ id: "lamp", qty: 2 })]);
  assert.deepEqual(setQty(cart, "lamp", 5), [{ id: "mouse", qty: 1 }, { id: "lamp", qty: 5 }]);
  assert.deepEqual(setQty(cart, "lamp", 0), [{ id: "mouse", qty: 1 }]);
});
test("cartCount adds up the quantities", () => {
  assert.equal(cartCount([]), 0);
  assert.equal(cartCount([{ id: "mouse", qty: 2 }, { id: "lamp", qty: 3 }]), 5);
});
test("cartSubtotal uses a prices lookup", () => {
  assert.equal(cartSubtotal([{ id: "mouse", qty: 2 }, { id: "lamp", qty: 1 }], PRICES), 1350);
  assert.equal(cartSubtotal([], PRICES), 0);
});
test("cartLines builds display lines", () => {
  assert.deepEqual(cartLines([{ id: "hub", qty: 2 }], PRICES), [{ id: "hub", qty: 2, price: 900, total: 1800 }]);
});
