import { test } from "node:test";
import assert from "node:assert/strict";
import { saveCart, loadCart } from "./storage.js";

test("saveCart returns JSON text", () => {
  assert.equal(saveCart([{ id: "mouse", qty: 2 }]), '[{"id":"mouse","qty":2}]');
});
test("round trip", () => {
  const cart = [{ id: "mouse", qty: 2 }, { id: "lamp", qty: 1 }];
  assert.deepEqual(loadCart(saveCart(cart)), cart);
});
test("missing or invalid text gives an empty cart", () => {
  for (const text of [null, undefined, "", "not json", "{bad}", '{"id":"mouse"}', "42"]) {
    assert.deepEqual(loadCart(text), [], String(text));
  }
});
test("bad lines are dropped", () => {
  const text = JSON.stringify([
    { id: "mouse", qty: 2 },
    { id: "lamp", qty: 0 },
    { id: "", qty: 1 },
    { id: "hub", qty: "3" },
    { id: "hub", qty: 1.5 },
    null,
    { qty: 1 },
    { id: "backpack", qty: 1 },
  ]);
  assert.deepEqual(loadCart(text), [{ id: "mouse", qty: 2 }, { id: "backpack", qty: 1 }]);
});
test("only id and qty are kept", () => {
  assert.deepEqual(loadCart('[{"id":"mouse","qty":1,"price":1}]'), [{ id: "mouse", qty: 1 }]);
});
