// The data the returns rules work with. Amounts are whole Egyptian pounds, as everywhere in ShopLite.
export type Category = "Keyboards and mice" | "Accessories" | "Audio" | "Bags";
export type OrderStatus = "pending" | "packed" | "shipped" | "delivered" | "cancelled";
export type PaymentMethod = "card" | "cod";
export type ReturnReason = "changed-mind" | "faulty" | "wrong-item";

export interface OrderLine {
  readonly id: string;
  name: string;
  category: Category;
  price: number;
  qty: number;
  /** Units of this line already returned by earlier requests. */
  returned: number;
}

export interface Order {
  readonly id: string; // "SL-1001"
  status: OrderStatus;
  /** When the courier delivered it (ISO 8601), or null if it hasn't arrived. */
  deliveredAt: string | null;
  lines: OrderLine[];
  /** The coupon discount on the whole order. */
  discount: number;
  deliveryFee: number;
  payment: PaymentMethod;
}

export interface ReturnLine {
  id: string;
  qty: number;
  reason: ReturnReason;
  /** Has the customer opened the sealed packaging? */
  opened: boolean;
}

export interface ReturnRequest {
  lines: ReturnLine[];
}

/** Why a return can't be accepted. Each code is named in the acceptance criteria (docs/returns/FEATURE.md). */
export type ReturnProblem =
  | { code: "empty-request" }
  | { code: "not-delivered" }
  | { code: "window-closed"; deadline: string }
  | { code: "unknown-item"; id: string }
  | { code: "too-many"; id: string; allowed: number }
  | { code: "hygiene"; id: string };

export type ReturnCheck = { ok: true; deadline: string } | { ok: false; problems: ReturnProblem[] };

export interface Refund {
  items: number;
  /** The share of the order's coupon discount that the returned items had (subtracted). */
  discount: number;
  /** The delivery fee, refunded only when every returned unit was our mistake (faulty or wrong item). */
  delivery: number;
  total: number;
  method: "card" | "wallet";
  /** The last day the money must reach the customer (YYYY-MM-DD, Cairo). */
  by: string;
}
