// The product filters in the address: /products?q=usb&category=audio&sort=price-asc&stock=1
import { isSortOrder } from "../../lib/products.ts";
import type { ProductFilters } from "../../lib/types.ts";

/** Reads the filters from the address; anything invalid falls back to the default. */
export function readFilters(params: URLSearchParams): ProductFilters {
  const sort = params.get("sort");
  return { q: params.get("q") ?? "", category: params.get("category") ?? "", sort: isSortOrder(sort) ? sort : "featured", stock: params.get("stock") === "1" };
}

/** The address for some filters: defaults are left out, so the plain list is just /products. */
export function writeFilters(filters: ProductFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.sort !== "featured") params.set("sort", filters.sort);
  if (filters.stock) params.set("stock", "1");
  return params;
}
