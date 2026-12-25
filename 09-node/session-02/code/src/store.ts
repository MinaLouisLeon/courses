// The catalogue in memory, with the queries the routes need. Session 3 swaps this for MongoDB.
import type { Product } from "./products.ts";
import type { ProductInput, ProductQuery } from "./schemas.ts";

export function createStore(seed: readonly Product[]) {
  let products = structuredClone([...seed]);

  return {
    list(query: ProductQuery) {
      const q = query.q?.toLowerCase();
      let list = products.filter(
        (p) =>
          (!q || p.name.toLowerCase().includes(q) || p.short.toLowerCase().includes(q)) &&
          (!query.category || p.category.toLowerCase() === query.category.toLowerCase()) &&
          (query.minPrice === undefined || p.price >= query.minPrice) &&
          (query.maxPrice === undefined || p.price <= query.maxPrice) &&
          (query.inStock === undefined || p.stock > 0 === query.inStock),
      );
      if (query.sort === "price") list = list.toSorted((a, b) => a.price - b.price);
      if (query.sort === "-price") list = list.toSorted((a, b) => b.price - a.price);
      if (query.sort === "name") list = list.toSorted((a, b) => a.name.localeCompare(b.name));
      const start = (query.page - 1) * query.limit;
      return { items: list.slice(start, start + query.limit), total: list.length };
    },
    get: (id: string) => products.find((p) => p.id === id),
    add(input: ProductInput): Product {
      const product = { ...input };
      products.push(product);
      return product;
    },
    update(id: string, changes: Partial<ProductInput>) {
      const product = products.find((p) => p.id === id);
      if (product) Object.assign(product, changes);
      return product;
    },
    remove(id: string) {
      const before = products.length;
      products = products.filter((p) => p.id !== id);
      return products.length < before;
    },
    categories() {
      const counts = new Map<string, number>();
      for (const p of products) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
      return [...counts].map(([name, count]) => ({ name, count })).toSorted((a, b) => a.name.localeCompare(b.name));
    },
  };
}

export type Store = ReturnType<typeof createStore>;
