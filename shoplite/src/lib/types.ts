// The ShopLite data model (milestone 4; milestone 6 adds OrderRequest and PlacedOrder for the API). Every other module takes its types from here.
import type { Governorate } from "./delivery.ts";

export type { Governorate };

/** One product in data/products.json. Prices are whole Egyptian pounds. */
export interface Product {
  readonly id: string;
  name: string;
  category: string;
  price: number;
  /** The old price when the product is on sale, otherwise null. */
  was: number | null;
  stock: number;
  short: string;
  description: string;
  specs: Record<string, string>;
  /** From the reviews (milestone 7's API); missing in older data. */
  rating?: { average: number; count: number };
}

/** A cart is an array of lines: which product, how many. */
export interface CartLine {
  readonly id: string;
  qty: number;
}

export type Cart = readonly CartLine[];

/** A cart line joined with its product, for display. */
export interface CartRow extends CartLine {
  product: Product;
  total: number;
}

export type SortOrder = "featured" | "price-asc" | "price-desc" | "name";

export interface ProductFilters {
  q: string;
  /** A category slug ("keyboards-and-mice"); "" means every category. */
  category: string;
  sort: SortOrder;
  stock: boolean;
}

export type CouponKind = "percent" | "fixed" | "freeship";

/** What checkout needs to know about a coupon (GET /api/coupons/:code). Amounts in whole EGP. */
export interface Coupon {
  code: string;
  kind: CouponKind;
  /** The percentage for "percent", the amount for "fixed", 0 for "freeship". */
  value: number;
  /** Below this subtotal the coupon is accepted but saves nothing. */
  minSubtotal: number;
}

export interface CheckoutSummary {
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  cashOnDelivery: boolean;
}

export type PaymentMethod = "card" | "cod";

/** Where an order is in its journey. The React and Node.js courses use it for order history and the admin panel. */
export type OrderStatus = "pending" | "packed" | "shipped" | "delivered" | "cancelled";

/** An order as the checkout form sends it. Milestone 7 stores these in MongoDB. */
export interface Order {
  readonly id: string;
  lines: readonly CartLine[];
  customer: { fullName: string; mobile: string; email: string | null };
  address: { governorate: Governorate; city: string; street: string };
  payment: PaymentMethod;
  coupon: string | null;
  summary: CheckoutSummary;
  status: OrderStatus;
  placedAt: string; // ISO date
}

/** What the checkout sends to POST /api/orders. The server works out the summary again: never trust the browser's. */
export interface OrderRequest {
  lines: readonly CartLine[];
  customer: Order["customer"];
  address: Order["address"];
  payment: PaymentMethod;
  coupon: string;
}

/** What POST /api/orders and GET /api/orders/:id answer. */
export type PlacedOrder = Order;
