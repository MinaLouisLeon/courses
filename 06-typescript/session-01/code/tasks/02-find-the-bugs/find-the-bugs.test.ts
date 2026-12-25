import { test } from "node:test";
import assert from "node:assert/strict";
import { orderTotal, isActive, withDelivery, couponCode } from "./find-the-bugs.ts";
import type { Order } from "./types.ts";

const order: Order = { id: "SL-1", status: "pending", lines: [{ productId: "mouse", qty: 2 }, { productId: "gone", qty: 1 }] };

test("orderTotal skips unknown products and uses qty", () => assert.equal(orderTotal(order), 700));
test("isActive", () => {
  assert.equal(isActive(order), true);
  assert.equal(isActive({ ...order, status: "cancelled" }), false);
});
test("withDelivery returns a number", () => {
  assert.equal(withDelivery(order), 760);
  assert.equal(withDelivery({ ...order, lines: [{ productId: "lamp", qty: 2 }] }), 1300);
});
test("couponCode", () => {
  assert.equal(couponCode({ ...order, coupon: " welcome10 " }), "WELCOME10");
  assert.equal(couponCode(order), "");
});
