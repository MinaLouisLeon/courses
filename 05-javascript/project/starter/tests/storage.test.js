import { test } from "node:test";
import assert from "node:assert/strict";
import { saveCart, loadCart } from "../js/lib/storage.js";

test("round trip and defensive loading", () => {
  const cart = [{ id: "mouse", qty: 2 }];
  assert.deepEqual(loadCart(saveCart(cart)), cart);
  for (const bad of [null, "", "nope", "{}", "[1,2]"]) assert.deepEqual(loadCart(bad), [], String(bad));
  assert.deepEqual(loadCart('[{"id":"mouse","qty":1.5},{"id":"hub","qty":1,"x":1}]'), [{ id: "hub", qty: 1 }]);
});
