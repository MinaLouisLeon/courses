// Order statuses as customers and staff read them.
import type { OrderStatus } from "../../lib/types.ts";

export const ORDER_STATUSES: readonly OrderStatus[] = ["pending", "packed", "shipped", "delivered", "cancelled"];

const labels: Record<OrderStatus, string> = {
  pending: "Received",
  packed: "Packed",
  shipped: "On its way",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const statusLabel = (status: OrderStatus): string => labels[status];
