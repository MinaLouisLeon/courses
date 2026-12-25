// Run with:  node --test
// Checks that `variables.js` prints exactly the expected output.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const file = fileURLToPath(new URL("./variables.js", import.meta.url));
const expected = "ShopLite: Calm H5 headphones costs 2300 EGP (5 left)\nnumber string boolean undefined\n";

test("Variables and types", () => {
  const output = execFileSync(process.execPath, [file], { encoding: "utf8" });
  assert.equal(output.trimEnd(), expected.trimEnd());
});
