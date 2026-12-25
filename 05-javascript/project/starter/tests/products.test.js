import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { queryProducts, slugify, priceLookup } from "../js/lib/products.js";

const products = Object.freeze(JSON.parse(readFileSync(new URL("../data/products.json", import.meta.url), "utf8")));
const ids = (list) => list.map((p) => p.id);

test("category slugs match the filter options", () => {
  assert.equal(slugify("Keyboards and mice"), "keyboards-and-mice");
  assert.deepEqual(ids(queryProducts(products, { category: "audio" })), ["headphones"]);
});
test("search, in-stock and sort combine", () => {
  assert.deepEqual(ids(queryProducts(products, { q: "usb-c" })), ["keyboard", "hub"]);
  assert.deepEqual(ids(queryProducts(products, { stock: true, sort: "price-desc" })), ["keyboard", "backpack", "hub", "lamp", "mouse"]);
  assert.equal(queryProducts(products).length, 6);
});
test("price lookup", () => {
  assert.equal(priceLookup(products).lamp, 650);
});
