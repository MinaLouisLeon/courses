// Task 03, part 2: a component that loads the products when it mounts.
import { useEffect } from "react";
import { formatEGP } from "../../src/data/products.ts";
import { fetchProducts } from "./productsSlice.ts";
import { useAppDispatch, useAppSelector } from "./store.ts";

/**
 * On mount (useEffect): dispatch(fetchProducts()).
 *   loading:   <p role="status">Loading products…</p>
 *   failed:    <p role="alert">Couldn't load products: {error}</p> <button type="button">Try again</button> (fetches again)
 *   succeeded: <ul aria-label="Products"> <li>{name} · {price}</li> … </ul>
 */
export function ProductList() {
  // TODO
  void useEffect; void formatEGP; void fetchProducts; void useAppDispatch; void useAppSelector;
  return null;
}
