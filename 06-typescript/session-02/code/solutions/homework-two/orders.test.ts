import { test } from "node:test";
import assert from "node:assert/strict";
import { Repository, OrderService, orderTotal } from "./index.ts";
import type { Order } from "./index.ts";

const lines = [{ productId: "lamp", qty: 2, price: 650 }];

test("Repository: add, get, update, remove, all, where", () => {
  const repo = new Repository<Order>();
  const order: Order = { id: "SL-1", customer: "Layla", status: "pending", lines };
  assert.equal(repo.add(order), true);
  assert.equal(repo.add(order), false, "ids are unique");
  assert.equal(repo.get("SL-1")?.customer, "Layla");
  assert.equal(repo.get("nope"), undefined);
  const updated = repo.update("SL-1", { customer: "Layla Hassan" });
  assert.equal(updated?.customer, "Layla Hassan");
  assert.equal(updated?.id, "SL-1");
  assert.equal(repo.update("nope", { customer: "x" }), undefined);
  assert.equal(repo.all().length, 1);
  assert.deepEqual(repo.where((o) => o.customer.startsWith("Layla")).map((o) => o.id), ["SL-1"]);
  assert.equal(repo.remove("SL-1"), true);
  assert.equal(repo.remove("SL-1"), false);
});
test("Repository.all returns a copy", () => {
  const repo = new Repository<Order>();
  repo.add({ id: "SL-1", customer: "A", status: "pending", lines });
  repo.all().pop();
  assert.equal(repo.all().length, 1);
});
test("orderTotal", () => assert.equal(orderTotal({ id: "x", customer: "x", status: "pending", lines }), 1300));
test("OrderService: place, advance, cancel", () => {
  const service = new OrderService(new Repository<Order>());
  const placed = service.place("Omar", lines);
  assert.ok(placed.ok);
  if (!placed.ok) return;
  assert.equal(placed.value.id, "SL-1001");
  assert.equal(placed.value.status, "pending");
  assert.equal(service.place("Nour", lines).ok && "SL-1002", "SL-1002");
  assert.deepEqual(service.place("Empty", []), { ok: false, error: "An order needs at least one line" });

  assert.deepEqual(service.advance("SL-1001"), { ok: true, value: "packed" });
  assert.deepEqual(service.advance("SL-1001"), { ok: true, value: "shipped" });
  assert.deepEqual(service.cancel("SL-1001"), { ok: false, error: "Shipped orders can't be cancelled" });
  assert.deepEqual(service.advance("SL-1001"), { ok: true, value: "delivered" });
  assert.deepEqual(service.advance("SL-1001"), { ok: false, error: "SL-1001 is already delivered" });

  assert.deepEqual(service.cancel("SL-1002"), { ok: true, value: "cancelled" });
  assert.deepEqual(service.advance("SL-1002"), { ok: false, error: "SL-1002 is already cancelled" });
  assert.deepEqual(service.advance("SL-9"), { ok: false, error: "No order SL-9" });
  assert.deepEqual(service.byStatus("delivered").map((o) => o.id), ["SL-1001"]);
});
