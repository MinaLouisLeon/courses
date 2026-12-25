// The data and the result shape for order cancellation (Task 01's spec). Don't change this file.
export type OrderStatus = "pending" | "packed" | "shipped" | "delivered" | "cancelled";

export interface Order {
  readonly id: string;
  status: OrderStatus;
  /** When the customer placed it (ISO 8601). */
  placedAt: string;
  total: number;
  payment: "card" | "cod";
  coupon: string | null;
  lines: { id: string; qty: number }[];
}

export type CancelResult =
  | { ok: false; reason: "too-late" | "already-cancelled" }
  | {
      ok: true;
      /** The handling fee kept (BR-2, BR-3). */
      fee: number;
      /** The amount refunded to the card (BR-4). */
      refund: number;
      /** The last day of the refund (YYYY-MM-DD, Cairo), or null when nothing is refunded. */
      refundBy: string | null;
      /** The coupon the customer can use again (BR-5). */
      releaseCoupon: string | null;
      /** What goes back into stock (BR-6). */
      restock: { id: string; qty: number }[];
    };
