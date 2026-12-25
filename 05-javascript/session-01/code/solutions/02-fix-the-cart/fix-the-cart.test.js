// Run with:  node --test
// Checks that `fix-the-cart.js` prints exactly the expected output.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const file = fileURLToPath(new URL("./fix-the-cart.js", import.meta.url));
const expected = "Subtotal: 3250 EGP\nDelivery: 0\nCoupon: 0%\nTotal: 3250 EGP\nBig order: true\n";

test("Fix the cart total", () => {
  const output = execFileSync(process.execPath, [file], { encoding: "utf8" });
  assert.equal(output.trimEnd(), expected.trimEnd());
});
