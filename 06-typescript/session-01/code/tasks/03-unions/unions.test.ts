import { test } from "node:test";
import assert from "node:assert/strict";
import { statusLabel, parsePrice, describePayment, paymentFee } from "./unions.ts";

test("statusLabel", () => {
  assert.equal(statusLabel("pending"), "Order received");
  assert.equal(statusLabel("packed"), "Packed");
  assert.equal(statusLabel("shipped"), "On its way");
  assert.equal(statusLabel("delivered"), "Delivered");
  assert.equal(statusLabel("cancelled"), "Cancelled");
});
test("parsePrice", () => {
  assert.equal(parsePrice(650), 650);
  assert.equal(parsePrice("650"), 650);
  assert.equal(parsePrice("1,450"), 1450);
  assert.equal(parsePrice(" 900 EGP "), 900);
  assert.equal(parsePrice("free"), null);
  assert.equal(parsePrice(""), null);
  assert.equal(parsePrice(Number.NaN), null);
});
test("describePayment", () => {
  assert.equal(describePayment({ kind: "cash" }), "Cash on delivery");
  assert.equal(describePayment({ kind: "card", last4: "4417" }), "Card ending 4417");
  assert.equal(describePayment({ kind: "wallet", provider: "InstaPay", phone: "010 1234 5678" }), "InstaPay (010 1234 5678)");
});
test("paymentFee", () => {
  assert.equal(paymentFee({ kind: "cash" }, 900), 10);
  assert.equal(paymentFee({ kind: "card", last4: "1" }, 900), 0);
  assert.equal(paymentFee({ kind: "wallet", provider: "Vodafone Cash", phone: "0" }, 1450), 15);
});
