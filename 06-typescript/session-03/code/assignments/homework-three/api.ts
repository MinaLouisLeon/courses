// api.ts: write isProduct, parseProducts and createProductService (see README.md)
import type { Product, ProductService } from "./types.ts";

export function isProduct(value: unknown): value is Product {
  // TODO
}

export function parseProducts(data: unknown): Product[] {
  // TODO
}

export function createProductService(fetcher: typeof fetch, url = "/products.json"): ProductService {
  // TODO
}
