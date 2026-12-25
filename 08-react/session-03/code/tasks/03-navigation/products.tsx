// Task 03, part 2: filters kept in the URL (?category=Audio&sort=price-asc), and a Back button.
import { useNavigate, useSearchParams } from "react-router";
import { PRODUCTS } from "../../src/data/products.ts";

export const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];

/**
 * <h1>All products</h1>
 * <label>Category <select>  "All categories" (value "") then CATEGORIES  </select></label>
 * <label>Sort <select>  "Featured" (value "featured"), "Price: low to high" ("price-asc"), "Price: high to low" ("price-desc")  </select></label>
 * <ul aria-label="Products"> <li>{name}</li> … </ul>
 *
 * Read category and sort from the URL with useSearchParams (no useState!). Changing a select updates the URL,
 * keeping the other parameter. "All categories" and "Featured" REMOVE their parameter from the URL.
 */
export function ProductsPage() {
  // TODO
  void useSearchParams;
  return null;
}

/** <button type="button">← Back</button> that goes one step back in the history (useNavigate). */
export function BackButton() {
  // TODO
  void useNavigate;
  return null;
}
