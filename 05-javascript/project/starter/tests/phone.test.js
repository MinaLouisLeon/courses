import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizePhone, isValidMobile } from "../js/lib/phone.js";

test("accepts spaces, dashes and +20 (UX audit issue)", () => {
  for (const n of ["010 1234 5678", "+20 10 1234 5678", "0020 11 2345 6789", "012-3456-7890", "01512345678"]) {
    assert.equal(isValidMobile(n), true, n);
  }
  assert.equal(normalizePhone("+20 10 1234 5678"), "01012345678");
});
test("rejects wrong numbers", () => {
  for (const n of ["0101234567", "01312345678", "02 2345 6789", "abc", ""]) assert.equal(isValidMobile(n), false, n);
});
