import { test } from "node:test";
import assert from "node:assert/strict";
import { lineTotal, applyDiscount, cartSubtotal, installments, makeOrderNumbers } from "./functions-practice.js";

test("lineTotal with and without qty", () => {
  assert.equal(lineTotal(350, 2), 700);
  assert.equal(lineTotal(650), 650);
});
test("applyDiscount is an arrow function that rounds", () => {
  assert.equal(typeof applyDiscount, "function");
  assert.equal(applyDiscount(1000, 10), 900);
  assert.equal(applyDiscount(1450, 15), 1233);
});
test("cartSubtotal adds any number of values", () => {
  assert.equal(cartSubtotal(700, 650), 1350);
  assert.equal(cartSubtotal(), 0);
  assert.equal(cartSubtotal(1, 2, 3, 4, 5), 15);
});
test("installments add up exactly", () => {
  assert.deepEqual(installments(1000, 3), [334, 333, 333]);
  assert.deepEqual(installments(2300, 4), [575, 575, 575, 575]);
  assert.deepEqual(installments(1450, 6), [242, 242, 242, 242, 241, 241]);
});
test("makeOrderNumbers keeps its own counter", () => {
  const a = makeOrderNumbers("SL-");
  const b = makeOrderNumbers("TEST-");
  assert.equal(a(), "SL-1");
  assert.equal(a(), "SL-2");
  assert.equal(b(), "TEST-1");
  assert.equal(a(), "SL-3");
});
