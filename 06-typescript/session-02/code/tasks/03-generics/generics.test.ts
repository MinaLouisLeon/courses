import { test } from "node:test";
import assert from "node:assert/strict";
import { last, pluck, groupBy, parseQty, Store, ok, err } from "./generics.ts";
import type { Product } from "./generics.ts";

const products: Product[] = [
  { id: "mouse", name: "Glide M2", category: "Keyboards and mice", price: 350, stock: 42 },
  { id: "hub", name: "7-in-1 hub", category: "Accessories", price: 900, stock: 15 },
  { id: "lamp", name: "Arc lamp", category: "Accessories", price: 650, stock: 8 },
];

test("last and pluck", () => {
  assert.equal(last([1, 2, 3]), 3);
  assert.equal(last([]), undefined);
  assert.deepEqual(pluck(products, "price"), [350, 900, 650]);
});
test("groupBy", () => {
  const groups = groupBy(products, (p) => p.category);
  assert.deepEqual(Object.keys(groups), ["Keyboards and mice", "Accessories"]);
  assert.deepEqual(groups["Accessories"]!.map((p) => p.id), ["hub", "lamp"]);
});
test("Result helpers and parseQty", () => {
  assert.deepEqual(ok(1), { ok: true, value: 1 });
  assert.deepEqual(err("x"), { ok: false, error: "x" });
  assert.deepEqual(parseQty("2"), { ok: true, value: 2 });
  for (const bad of ["0", "1.5", "two", "6", ""]) {
    assert.deepEqual(parseQty(bad), { ok: false, error: "Quantity must be a whole number from 1 to 5" }, bad);
  }
});
test("Store", () => {
  const store = new Store({ count: 0 });
  const seen: number[] = [];
  const stop = store.subscribe((s) => seen.push(s.count));
  store.set({ count: 1 });
  store.update((s) => ({ count: s.count + 1 }));
  stop();
  store.set({ count: 9 });
  assert.deepEqual(seen, [1, 2]);
  assert.equal(store.get().count, 9);
});
