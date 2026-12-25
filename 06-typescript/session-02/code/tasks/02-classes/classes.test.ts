import { test } from "node:test";
import assert from "node:assert/strict";
import { CashOnDelivery, Card, Wallet, Inventory, checkout, PaymentMethod } from "./classes.ts";

test("payment methods", () => {
  const card = new Card("4417");
  assert.ok(card instanceof PaymentMethod);
  assert.equal(card.summary(1450), "Card ending 4417: 1,450 EGP + 0 EGP fee");
  assert.equal(card.matches("4417"), true);
  assert.equal(Object.keys(card).includes("last4"), false, "last4 is #private");
  const wallet = new Wallet("InstaPay", "01012345678");
  assert.equal(wallet.summary(1450), "InstaPay (01012345678): 1,450 EGP + 15 EGP fee");
  const cash = new CashOnDelivery();
  assert.equal(cash.canPay(5000), true);
  assert.equal(cash.canPay(5001), false);
  assert.equal(cash.canPay(0), false);
});
test("checkout picks the first method that can pay", () => {
  const methods = [new CashOnDelivery(), new Card("4417")];
  assert.equal(checkout(900, methods), "Cash on delivery: 900 EGP + 10 EGP fee");
  assert.equal(checkout(7250, methods), "Card ending 4417: 7,250 EGP + 0 EGP fee");
  assert.equal(checkout(7250, [new CashOnDelivery()]), "No payment method available");
});
test("inventory", () => {
  const inv = new Inventory({ mouse: 42, lamp: 8, headphones: 0 });
  assert.equal(inv.totalUnits, 50);
  assert.equal(inv.reserve("lamp", 3), true);
  assert.equal(inv.available("lamp"), 5);
  assert.equal(inv.reserve("lamp", 6), false);
  assert.equal(inv.available("lamp"), 5);
  assert.equal(inv.reserve("nope", 1), false);
  assert.deepEqual(inv.lowStock(), ["lamp"]);
  assert.equal(Inventory.LOW_STOCK, 10);
});
