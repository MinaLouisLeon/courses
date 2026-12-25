import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { inStock, byCategory, search, sortProducts, onSale, categories, priceLookup } from "./products.js";

const products = Object.freeze(JSON.parse(readFileSync(new URL("./products.json", import.meta.url), "utf8")));

test("inStock", () => {
  assert.deepEqual(inStock(products).map((p) => p.id), ["mouse", "keyboard", "hub", "lamp", "backpack"]);
});
test("byCategory; \"All\" returns everything", () => {
  assert.deepEqual(byCategory(products, "Accessories").map((p) => p.id), ["hub", "lamp"]);
  assert.equal(byCategory(products, "All").length, 6);
});
test("search is case-insensitive, trims, and checks the name and the short description", () => {
  assert.deepEqual(search(products, "  KEYBOARD ").map((p) => p.id), ["keyboard"]);
  assert.deepEqual(search(products, "usb-c").map((p) => p.id), ["keyboard", "hub"]);
  assert.equal(search(products, "").length, 6);
  assert.deepEqual(search(products, "xyz"), []);
});
test("sortProducts by price and name, without changing the input", () => {
  assert.deepEqual(sortProducts(products, "price-asc").map((p) => p.price), [350, 650, 900, 1100, 1450, 2300]);
  assert.deepEqual(sortProducts(products, "price-desc").map((p) => p.price), [2300, 1450, 1100, 900, 650, 350]);
  assert.deepEqual(sortProducts(products, "name").map((p) => p.id), ["hub", "lamp", "headphones", "backpack", "mouse", "keyboard"]);
  assert.equal(sortProducts(products, "featured"), products);
});
test("onSale returns { id, percentOff } rounded", () => {
  assert.deepEqual(onSale(products), [{ id: "keyboard", percentOff: 9 }, { id: "lamp", percentOff: 13 }]);
});
test("categories: unique, in order of first appearance", () => {
  assert.deepEqual(categories(products), ["Keyboards and mice", "Accessories", "Audio", "Bags"]);
});
test("priceLookup", () => {
  assert.deepEqual(priceLookup(products), { mouse: 350, keyboard: 1450, hub: 900, lamp: 650, headphones: 2300, backpack: 1100 });
});
