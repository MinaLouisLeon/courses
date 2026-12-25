// Product queries (Session 3, task 02).
import type { Product, ProductFilters, SortOrder } from "./types.ts";

export const slugify = (text: string): string => text.toLowerCase().replaceAll(" ", "-");

export const inStock = <P extends Pick<Product, "stock">>(products: readonly P[]): P[] => products.filter((p) => p.stock > 0);

/** category is a slug ("keyboards-and-mice"); "" means every category. */
export const byCategory = <P extends Pick<Product, "category">>(products: readonly P[], category: string): P[] =>
  category === "" ? [...products] : products.filter((p) => slugify(p.category) === category);

export function search<P extends Pick<Product, "name" | "short">>(products: readonly P[], query: string): P[] {
  const q = query.trim().toLowerCase();
  if (q === "") return [...products];
  return products.filter((p) => p.name.toLowerCase().includes(q) || p.short.toLowerCase().includes(q));
}

const SORT_ORDERS: readonly SortOrder[] = ["featured", "price-asc", "price-desc", "name"];
export const isSortOrder = (value: unknown): value is SortOrder =>
  typeof value === "string" && (SORT_ORDERS as readonly string[]).includes(value);

export function sortProducts<P extends Pick<Product, "price" | "name">>(products: readonly P[], order: SortOrder): P[] {
  switch (order) {
    case "price-asc":
      return products.toSorted((a, b) => a.price - b.price);
    case "price-desc":
      return products.toSorted((a, b) => b.price - a.price);
    case "name":
      return products.toSorted((a, b) => a.name.localeCompare(b.name));
    case "featured":
      return [...products];
  }
}

type Queryable = Pick<Product, "name" | "short" | "category" | "stock" | "price">;

/** Everything the product list needs, in one call. Missing filters use their defaults. */
export function queryProducts<P extends Queryable>(
  products: readonly P[],
  { q = "", category = "", sort = "featured", stock = false }: Partial<ProductFilters> = {},
): P[] {
  let result = search(products, q);
  result = byCategory(result, category);
  if (stock) result = inStock(result);
  return sortProducts(result, sort);
}

export const priceLookup = (products: readonly Pick<Product, "id" | "price">[]): Record<string, number> =>
  Object.fromEntries(products.map((p) => [p.id, p.price]));
