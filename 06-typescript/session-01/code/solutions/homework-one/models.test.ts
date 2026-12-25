import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isOnSale, percentOff, parseGovernorate, cartLines, GOVERNORATES } from "./models.ts";
import type { Product } from "./models.ts";

const products = JSON.parse(readFileSync(new URL("./products.json", import.meta.url), "utf8")) as Product[];
const byId = (id: string) => products.find((p) => p.id === id)!;

test("27 governorates", () => assert.equal(GOVERNORATES.length, 27));
test("isOnSale and percentOff", () => {
  assert.equal(isOnSale(byId("keyboard")), true);
  assert.equal(isOnSale(byId("mouse")), false);
  assert.equal(percentOff(byId("lamp")), 13);
  assert.equal(percentOff(byId("mouse")), 0);
});
test("parseGovernorate", () => {
  assert.equal(parseGovernorate("  gharbia "), "Gharbia");
  assert.equal(parseGovernorate("KAFR EL SHEIKH"), "Kafr El Sheikh");
  assert.equal(parseGovernorate("Tanta"), null);
});
test("cartLines skips unknown ids", () => {
  assert.deepEqual(cartLines([{ id: "lamp", qty: 2 }, { id: "gone", qty: 1 }], products), [
    { id: "lamp", name: "Arc LED desk lamp", qty: 2, total: 1300 },
  ]);
});
