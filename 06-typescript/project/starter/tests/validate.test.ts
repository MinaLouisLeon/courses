import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { assertProduct, parseProducts, ValidationError } from "../src/lib/validate.ts";

const data: unknown = JSON.parse(readFileSync(new URL("../data/products.json", import.meta.url), "utf8"));
const good = {
  id: "lamp", name: "Arc LED desk lamp", category: "Accessories", price: 650, was: 750, stock: 8,
  short: "Three colour temperatures.", description: "A lamp.", specs: { Power: "8 W" },
};

test("every product in data/products.json is valid", () => {
  const { products, issues } = parseProducts(data);
  assert.deepEqual(issues, []);
  assert.equal(products.length, 6);
});
test("bad products are reported, good ones kept", () => {
  const { products, issues } = parseProducts([good, { ...good, id: "x", price: "650" }, { ...good, id: "lamp" }, { ...good, id: "hub", was: 600 }]);
  assert.deepEqual(products.map((p) => p.id), ["lamp"]);
  assert.deepEqual(issues, [
    "Product 2: needs a price in whole pounds",
    'Product 3: duplicate id "lamp"',
    "Product 4: was must be null or more than the price",
  ]);
  assert.deepEqual(parseProducts({}).issues, ["Expected a list of products"]);
});
test("assertProduct narrows or throws", () => {
  assert.doesNotThrow(() => assertProduct(good, 1));
  assert.throws(() => assertProduct({ ...good, specs: { Power: 8 } }, 1), ValidationError);
  assert.throws(() => assertProduct({ ...good, id: "Lamp Pro" }, 1), /lowercase/);
});
