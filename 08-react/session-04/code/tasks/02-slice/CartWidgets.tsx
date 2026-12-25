// Task 02, part 3: components connected to the store with the typed hooks.
import { formatEGP, PRODUCTS } from "../../src/data/products.ts";
import { cartCleared, itemAdded, itemRemoved, quantityChanged } from "./cartSlice.ts";
import { selectCount, selectLines, selectSubtotal } from "./selectors.ts";
import { useAppDispatch, useAppSelector } from "./store.ts";

/**
 * <button type="button">Add to cart</button>, dispatching itemAdded(productId).
 * Out of stock (stock 0): the button says "Sold out" and is disabled.
 */
export function AddToCartButton({ productId }: { productId: string }) {
  // TODO
  void productId; void PRODUCTS; void itemAdded; void useAppDispatch;
  return null;
}

/**
 * <section aria-label="Cart">
 *   <h2>Cart: 3 items · 1,650 EGP</h2>            ("1 item" for one)
 *   empty: <p>Your cart is empty.</p>
 *   otherwise <ul> one <li> per line:
 *     {name}  <input type="number" aria-label="Quantity for {name}" value={qty}> → quantityChanged
 *             {formatted line total}  <button>Remove {name}</button> → itemRemoved
 *   and <button>Clear cart</button> → cartCleared
 * </section>
 */
export function CartSummary() {
  // TODO
  void formatEGP; void cartCleared; void itemRemoved; void quantityChanged;
  void selectCount; void selectLines; void selectSubtotal; void useAppSelector;
  return null;
}
