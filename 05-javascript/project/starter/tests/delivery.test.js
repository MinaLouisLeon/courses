import { test } from "node:test";
import assert from "node:assert/strict";
import { deliveryFee, deliveryDays, GOVERNORATES } from "../js/lib/delivery.js";

test("27 unique governorates, including Gharbia", () => {
  assert.equal(GOVERNORATES.length, 27);
  assert.equal(new Set(GOVERNORATES).size, 27);
  assert.ok(GOVERNORATES.includes("Gharbia"));
});
test("delivery fee", () => {
  assert.equal(deliveryFee("Cairo", 999), 60);
  assert.equal(deliveryFee("Gharbia", 999), 85);
  assert.equal(deliveryFee("Aswan", 1000), 0);
});
test("delivery days", () => {
  assert.equal(deliveryDays("Giza"), "1–2");
  assert.equal(deliveryDays("Suez"), "3–5");
});
