import { test } from "node:test";
import assert from "node:assert/strict";
import { checkoutSummary, couponDiscount, isKnownCoupon } from "../js/lib/checkout.js";
import { formatEGP } from "../js/lib/money.js";

test("coupons", () => {
  assert.equal(couponDiscount(" welcome10 ", 1000), 100);
  assert.equal(couponDiscount("SAVE200", 999), 0);
  assert.equal(isKnownCoupon("freeship"), true);
});
test("summary uses the subtotal after the discount for free delivery", () => {
  assert.deepEqual(checkoutSummary({ subtotal: 1050, governorate: "Giza", coupon: "WELCOME10" }),
    { subtotal: 1050, discount: 105, delivery: 60, total: 1005, cashOnDelivery: true });
  assert.equal(checkoutSummary({ subtotal: 5600, governorate: "Cairo" }).cashOnDelivery, false);
});
test("money format", () => {
  assert.equal(formatEGP(2300), "2,300 EGP");
});
