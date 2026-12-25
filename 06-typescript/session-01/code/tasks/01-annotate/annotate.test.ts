import { test } from "node:test";
import assert from "node:assert/strict";
import { deliveryFee, formatEGP, subtotal, couponLabel, SHOP_NAME } from "./annotate.ts";

test("values are unchanged", () => {
  assert.equal(SHOP_NAME, "ShopLite");
  assert.equal(deliveryFee("Cairo", 850), 60);
  assert.equal(deliveryFee("Gharbia", 850), 85);
  assert.equal(deliveryFee("Aswan", 1000), 0);
  assert.equal(formatEGP(1450), "1,450 EGP");
  assert.equal(subtotal([{ name: "Mouse", price: 350, qty: 2 }, { name: "Lamp", price: 650, qty: 1 }]), 1350);
  assert.equal(couponLabel(undefined), "No coupon");
  assert.equal(couponLabel("welcome10"), "Coupon: WELCOME10");
});
