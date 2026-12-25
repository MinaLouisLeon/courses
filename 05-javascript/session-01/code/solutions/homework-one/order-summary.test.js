// Run with:  node --test
// Checks that `order-summary.js` prints exactly the expected output.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const file = fileURLToPath(new URL("./order-summary.js", import.meta.url));
const expected = "Order for Omar Fathy, delivered to Gharbia\n2 \u00d7 Calm H5 noise-cancelling headphones\nGift wrap: yes\nSubtotal: EGP\u00a04,650\nDelivery: free (3\u20135 working days)\nTotal: EGP\u00a04,650\nCash on delivery: available\n";

test("Order summary", () => {
  const output = execFileSync(process.execPath, [file], { encoding: "utf8" });
  assert.equal(output.trimEnd(), expected.trimEnd());
});
