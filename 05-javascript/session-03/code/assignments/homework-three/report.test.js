import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { orderTotal, activeOrders, revenue, bestSellers, ordersByCustomer, report } from "./report.js";

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const products = read("./products.json");
const orders = Object.freeze(read("./orders.json"));
const prices = Object.fromEntries(products.map((p) => [p.id, p.price]));

test("orderTotal (items only, no delivery)", () => {
  assert.equal(orderTotal(orders[0], prices), 1350);
  assert.equal(orderTotal(orders[4], prices), 3100);
});
test("activeOrders leaves out cancelled orders", () => {
  assert.deepEqual(activeOrders(orders).map((o) => o.id), ["SL-1001", "SL-1002", "SL-1004", "SL-1005"]);
});
test("revenue counts delivered orders only", () => {
  assert.equal(revenue(orders, prices), 1350 + 1450);
});
test("bestSellers: units sold in active orders, most first, ties by id", () => {
  assert.deepEqual(bestSellers(orders), [
    { id: "mouse", units: 4 },
    { id: "lamp", units: 3 },
    { id: "backpack", units: 1 },
    { id: "headphones", units: 1 },
    { id: "keyboard", units: 1 },
  ]);
});
test("ordersByCustomer counts active orders per customer", () => {
  assert.deepEqual(ordersByCustomer(orders), { "Layla Hassan": 2, "Omar Fathy": 1, "Karim Samy": 1 });
});
test("report returns JSON text with the summary", () => {
  const data = JSON.parse(report(orders, products));
  assert.deepEqual(data, {
    orders: 5,
    active: 4,
    revenue: 2800,
    bestSeller: "Glide M2 wireless mouse",
    outOfStockOrdered: ["Calm H5 noise-cancelling headphones"],
  });
});
