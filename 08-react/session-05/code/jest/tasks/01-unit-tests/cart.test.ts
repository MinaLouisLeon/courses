// Task 01, part 1: unit tests for the pure functions in src/lib/cart.ts.
// Replace each it.todo with a real test. npm run task tasks/01-unit-tests
import { describe, expect, it } from "@jest/globals";
import { applyCoupon, shippingFor, subtotal } from "../../src/lib/cart.ts";

describe("subtotal", () => {
  it.todo("adds price × quantity for every line");
  it.todo("is 0 for an empty cart");
});

describe("shippingFor", () => {
  it.todo("charges 60 EGP below 1,000 EGP");
  it.todo("is free from exactly 1,000 EGP");
});

describe("applyCoupon", () => {
  it.todo("takes 10% off with SAVE10, in any case and with spaces");
  it.todo("reports an unknown code");
});
void [expect, applyCoupon, shippingFor, subtotal];
