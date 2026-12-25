// api.ts: check unknown data, and a service that uses any fetch function
import type { Product, ProductService } from "./types.ts";

export function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;
  const p = value as Record<string, unknown>;
  return (
    typeof p.id === "string" &&
    typeof p.name === "string" &&
    typeof p.category === "string" &&
    typeof p.price === "number" &&
    (p.was === null || typeof p.was === "number") &&
    typeof p.stock === "number"
  );
}

export function parseProducts(data: unknown): Product[] {
  if (!Array.isArray(data)) throw new Error("Expected a list of products");
  data.forEach((item: unknown, i) => {
    if (!isProduct(item)) throw new Error(`Product ${i + 1} is invalid`);
  });
  return data as Product[];
}

export function createProductService(fetcher: typeof fetch, url = "/products.json"): ProductService {
  return {
    async list(signal) {
      const response = await fetcher(url, { signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return parseProducts(await response.json());
    },
  };
}
