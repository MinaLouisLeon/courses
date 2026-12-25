// Homework three solution
export const orderTotal = (order, prices) =>
  order.items.reduce((sum, item) => sum + prices[item.id] * item.qty, 0);

export const activeOrders = (orders) => orders.filter((o) => o.status !== "cancelled");

export const revenue = (orders, prices) =>
  orders.filter((o) => o.status === "delivered").reduce((sum, o) => sum + orderTotal(o, prices), 0);

export function bestSellers(orders) {
  const units = {};
  for (const order of activeOrders(orders)) {
    for (const item of order.items) {
      units[item.id] = (units[item.id] ?? 0) + item.qty;
    }
  }
  return Object.entries(units)
    .map(([id, count]) => ({ id, units: count }))
    .toSorted((a, b) => b.units - a.units || a.id.localeCompare(b.id));
}

export function ordersByCustomer(orders) {
  const counts = {};
  for (const { customer } of activeOrders(orders)) {
    counts[customer] = (counts[customer] ?? 0) + 1;
  }
  return counts;
}

export function report(orders, products) {
  const prices = Object.fromEntries(products.map((p) => [p.id, p.price]));
  const byId = Object.fromEntries(products.map((p) => [p.id, p]));
  const ordered = new Set(activeOrders(orders).flatMap((o) => o.items.map((i) => i.id)));
  const summary = {
    orders: orders.length,
    active: activeOrders(orders).length,
    revenue: revenue(orders, prices),
    bestSeller: byId[bestSellers(orders)[0].id].name,
    outOfStockOrdered: [...ordered].filter((id) => byId[id].stock === 0).map((id) => byId[id].name),
  };
  return JSON.stringify(summary, null, 2);
}
