import { test } from "node:test";
import assert from "node:assert/strict";
import { deliveryFee, deliveryDays, statusMessage } from "./delivery.js";

test("free delivery from 1000 EGP", () => {
  assert.equal(deliveryFee("Aswan", 1000), 0);
  assert.equal(deliveryFee("Cairo", 2500), 0);
});
test("60 EGP for Cairo, Alexandria and Giza below 1000", () => {
  assert.equal(deliveryFee("Cairo", 999), 60);
  assert.equal(deliveryFee("Alexandria", 350), 60);
  assert.equal(deliveryFee("Giza", 0), 60);
});
test("85 EGP elsewhere below 1000", () => {
  assert.equal(deliveryFee("Gharbia", 850), 85);
  assert.equal(deliveryFee("Aswan", 999), 85);
});
test("delivery days", () => {
  assert.equal(deliveryDays("Giza"), "1–2");
  assert.equal(deliveryDays("Gharbia"), "3–5");
});
test("status messages", () => {
  assert.equal(statusMessage("pending"), "We received your order.");
  assert.equal(statusMessage("packed"), "Your order is packed.");
  assert.equal(statusMessage("shipped"), "Your order is with the courier.");
  assert.equal(statusMessage("delivered"), "Delivered. Enjoy!");
  assert.equal(statusMessage("lost"), "Unknown status");
});
