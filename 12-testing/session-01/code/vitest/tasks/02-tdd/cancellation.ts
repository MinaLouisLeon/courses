// Task 02: build cancelOrder test-first. Start in cancellation.test.ts: turn one it.todo into a failing test,
// write just enough code here to pass it, tidy up, then the next one.
import type { CancelResult, Order } from "./types.ts";

export function cancelOrder(order: Order, now: Date): CancelResult {
  throw new Error(`Not implemented yet (order ${order.id}, ${now.toISOString()})`);
}
