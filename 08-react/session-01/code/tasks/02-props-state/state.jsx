// Task 02: props and state.   npm run task tasks/02-props-state
import { useState } from "react";
import { formatEGP } from "../../src/data/products.js";

/**
 * A quantity picker that owns its state, starting at 1.
 * <button aria-label="Decrease quantity">−</button> <output>{qty}</output> <button aria-label="Increase quantity">+</button>
 * Never below 1 or above `max` (default 10): disable the button at each end.
 */
export function QuantityPicker({ max }) {
  // TODO
  void useState; void max;
  return null;
}

/**
 * The same picker, CONTROLLED: the parent owns the value.
 * Shows `value`; the buttons call onChange(value - 1) / onChange(value + 1). Same limits (1 and `max`).
 * Label the buttons "Decrease {label}" and "Increase {label}" (label: a product name, for example).
 */
export function QtyStepper({ value, max, label, onChange }) {
  // TODO
  void value; void max; void label; void onChange;
  return null;
}

/**
 * items: [{ product, qty }, …]
 * <section aria-label="Cart summary">
 *   <p>{count} items · {formatted subtotal}</p>          ("1 item" for one; count = the sum of the quantities)
 *   subtotal >= 1000: <p>Free delivery</p>
 *   otherwise:        <p>Add {formatted amount} more for free delivery</p>    (empty cart: no delivery line)
 * </section>
 */
export function CartSummary({ items }) {
  // TODO
  void items; void formatEGP;
  return null;
}

/**
 * Lifting state up: MiniShop owns the quantities ({ productId: qty }, starting at 0 for every product).
 * One <li> per product: {name} and a QtyStepper (max = the stock, label = the name). Quantities may go down to 0 here:
 * give QtyStepper a `min` of 0 if you add one, or allow 0 another way.
 * Below the list, a CartSummary of the products with a quantity above 0.
 */
export function MiniShop({ products }) {
  // TODO
  void products;
  return null;
}
