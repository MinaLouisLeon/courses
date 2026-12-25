// types.ts — the data types (given)
export type OrderStatus = "pending" | "packed" | "shipped" | "delivered" | "cancelled";

export interface Entity {
  readonly id: string;
}

export interface OrderLine {
  readonly productId: string;
  qty: number;
  price: number;
}

export interface Order extends Entity {
  customer: string;
  status: OrderStatus;
  lines: OrderLine[];
}

export type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
