import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizePhone, isValidMobile } from "./phone.js";

test("removes spaces and dashes", () => {
  assert.equal(normalizePhone("010 1234 5678"), "01012345678");
  assert.equal(normalizePhone("010-1234-5678"), "01012345678");
  assert.equal(normalizePhone("01012345678"), "01012345678");
});
test("converts +20 and 0020 to a leading 0", () => {
  assert.equal(normalizePhone("+20 10 1234 5678"), "01012345678");
  assert.equal(normalizePhone("0020 11 2345 6789"), "01123456789");
});
test("valid mobiles", () => {
  for (const n of ["010 1234 5678", "+20 11 1234 5678", "012-3456-7890", "01512345678"]) {
    assert.equal(isValidMobile(n), true, n);
  }
});
test("invalid mobiles", () => {
  for (const n of ["0101234567", "010123456789", "01312345678", "0101234567a", "02 2345 6789", ""]) {
    assert.equal(isValidMobile(n), false, n);
  }
});
