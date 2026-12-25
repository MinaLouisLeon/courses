// orders.ts — order rules, built on the repository
import type { Order, OrderLine, OrderStatus, Result } from "./types.ts";
import type { Repository } from "./repository.ts";

const NEXT: Partial<Record<OrderStatus, OrderStatus>> = { pending: "packed", packed: "shipped", shipped: "delivered" };

export const orderTotal = (order: Order): number => order.lines.reduce((sum, l) => sum + l.price * l.qty, 0);

export class OrderService {
  readonly #orders: Repository<Order>;
  #nextNumber = 1001;

  constructor(orders: Repository<Order>) {
    this.#orders = orders;
  }

  place(customer: string, lines: OrderLine[]): Result<Order> {
    if (lines.length === 0) return { ok: false, error: "An order needs at least one line" };
    const order: Order = { id: `SL-${this.#nextNumber++}`, customer, status: "pending", lines };
    this.#orders.add(order);
    return { ok: true, value: order };
  }

  advance(id: string): Result<OrderStatus> {
    const order = this.#orders.get(id);
    if (order === undefined) return { ok: false, error: `No order ${id}` };
    const next = NEXT[order.status];
    if (next === undefined) return { ok: false, error: `${id} is already ${order.status}` };
    this.#orders.update(id, { status: next });
    return { ok: true, value: next };
  }

  cancel(id: string): Result<OrderStatus> {
    const order = this.#orders.get(id);
    if (order === undefined) return { ok: false, error: `No order ${id}` };
    if (order.status === "shipped" || order.status === "delivered") {
      return { ok: false, error: `${order.status === "shipped" ? "Shipped" : "Delivered"} orders can't be cancelled` };
    }
    this.#orders.update(id, { status: "cancelled" });
    return { ok: true, value: "cancelled" };
  }

  byStatus(status: OrderStatus): Order[] {
    return this.#orders.where((o) => o.status === status);
  }
}
