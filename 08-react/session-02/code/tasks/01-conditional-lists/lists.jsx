// Task 01: conditional rendering, lists and keys.   npm run task tasks/01-conditional-lists
import { Fragment } from "react";
import { formatEGP } from "../../src/data/products.js";

/**
 * stock over 10 → nothing (null)
 * stock 1–10    → <p className="note">Hurry, only {stock} left</p>
 * stock 0       → <p className="note note--out">Sold out</p>
 */
export function StockNote({ stock }) {
  // TODO
  void stock;
  return null;
}

/**
 * No products: <p>{emptyText}</p>   (emptyText defaults to "No products match.")
 * Otherwise:   <ul aria-label="Products"> one <li> per product, KEYED BY ITS ID, containing:
 *                <strong>{name}</strong> {formatted price} and a <StockNote>
 *              </ul>
 */
export function ProductList({ products, emptyText }) {
  // TODO
  void products; void emptyText; void formatEGP;
  return null;
}

/**
 * Products grouped by category, in the order the categories first appear:
 * <dl aria-label="By category"> for each category: <dt>{category}</dt> then one <dd>{name}</dd> per product </dl>
 * The <dt> and its <dd>s have no wrapper element: use a keyed Fragment.
 */
export function ProductGroups({ products }) {
  // TODO
  void products; void Fragment;
  return null;
}
