import { test } from "node:test";
import assert from "node:assert/strict";
import { couponDiscount, checkoutSummary, receiptLines } from "./checkout.js";

test("coupon codes", () => {
  assert.equal(couponDiscount("WELCOME10", 1000), 100);
  assert.equal(couponDiscount("welcome10", 1000), 100, "codes are not case-sensitive");
  assert.equal(couponDiscount("SAVE200", 999), 0, "SAVE200 needs 1000 or more");
  assert.equal(couponDiscount("SAVE200", 1000), 200);
  assert.equal(couponDiscount("FREESHIP", 500), 0, "FREESHIP gives no discount, only free delivery");
  assert.equal(couponDiscount("NOPE", 1000), 0);
  assert.equal(couponDiscount("", 1000), 0);
});

test("summary for a near governorate", () => {
  assert.deepEqual(checkoutSummary({ subtotal: 850, governorate: "Cairo" }),
    { subtotal: 850, discount: 0, delivery: 60, total: 910, cashOnDelivery: true });
});

test("summary with a coupon and free delivery", () => {
  assert.deepEqual(checkoutSummary({ subtotal: 2300, governorate: "Gharbia", coupon: "WELCOME10" }),
    { subtotal: 2300, discount: 230, delivery: 0, total: 2070, cashOnDelivery: true });
});

test("FREESHIP removes the delivery fee", () => {
  assert.deepEqual(checkoutSummary({ subtotal: 650, governorate: "Aswan", coupon: "FREESHIP" }),
    { subtotal: 650, discount: 0, delivery: 0, total: 650, cashOnDelivery: true });
});

test("free delivery is based on the subtotal after the discount", () => {
  assert.equal(checkoutSummary({ subtotal: 1050, governorate: "Giza", coupon: "WELCOME10" }).delivery, 60);
});

test("no cash on delivery above 5000", () => {
  assert.equal(checkoutSummary({ subtotal: 5600, governorate: "Cairo" }).cashOnDelivery, false);
  assert.equal(checkoutSummary({ subtotal: 5000, governorate: "Cairo" }).cashOnDelivery, true);
});

test("receipt lines", () => {
  assert.deepEqual(receiptLines(checkoutSummary({ subtotal: 2300, governorate: "Gharbia", coupon: "WELCOME10" })), [
    "Subtotal: 2,300 EGP",
    "Discount: -230 EGP",
    "Delivery: free",
    "Total: 2,070 EGP",
    "Cash on delivery: yes",
  ]);
  assert.deepEqual(receiptLines(checkoutSummary({ subtotal: 850, governorate: "Cairo" })), [
    "Subtotal: 850 EGP",
    "Delivery: 60 EGP",
    "Total: 910 EGP",
    "Cash on delivery: yes",
  ], "no Discount line when the discount is 0");
});
