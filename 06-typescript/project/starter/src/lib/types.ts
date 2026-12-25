// The ShopLite data model. Fill in each TODO, then use these types everywhere instead of writing shapes inline.
import type { Governorate } from "./delivery.ts";

export type { Governorate };

/** One product in data/products.json. Open the file and describe every field. */
export interface Product {
  readonly id: string;
  // TODO: name, category, price, was (the old price, or null), stock, short, description, specs (text values by name)
}

/** One line of the cart: { id, qty } */
export interface CartLine {
  // TODO
}

export type Cart = readonly CartLine[];

/** A cart line joined with its product, for display: adds product and total. */
export interface CartRow extends CartLine {
  // TODO
}

// TODO: SortOrder ("featured" | "price-asc" | "price-desc" | "name"), ProductFilters ({ q, category, sort, stock }),
// CouponCode, CheckoutSummary ({ subtotal, discount, delivery, total, cashOnDelivery }), PaymentMethod,
// OrderStatus and Order (see the project README)
