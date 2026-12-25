// Task 01: three function components in JSX.   npm run task tasks/01-jsx-components
import { formatEGP } from "../../src/data/products.js";

/**
 * <p className="price">{formatEGP(price)} …</p>
 * When `was` is given and higher than `price` (a sale), also show inside the <p>:
 *   <del>{formatEGP(was)}</del> and <span className="badge badge--sale">Save 13%</span>
 *   (the percentage is Math.round((was - price) / was * 100))
 * `was` is optional: default it to null.
 */
export function Price({ price, was }) {
  // TODO
  void formatEGP; void price; void was;
  return null;
}

/**
 * stock 0      → <span className="badge badge--out">Sold out</span>
 * stock 1–10   → <span className="badge badge--low">Only 3 left</span>
 * otherwise    → <span className="badge">In stock</span>
 */
export function StockBadge({ stock }) {
  // TODO
  void stock;
  return null;
}

/**
 * <article className="card">
 *   <img src="/images/products/{id}-400.jpg" alt="" width={400} height={300} />
 *   <h3>{name}</h3>
 *   <Price … />  <StockBadge … />
 *   <p>{description}</p>
 *   <button type="button">Add to cart</button>   (disabled when the stock is 0)
 * </article>
 */
export function ProductCard({ product }) {
  // TODO
  void product;
  return null;
}
