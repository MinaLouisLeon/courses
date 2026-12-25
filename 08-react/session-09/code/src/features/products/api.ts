// Products endpoints: thin, typed wrappers around apiFetch.
import { apiFetch } from "../../api/client.ts";
import type { Product, ProductInput } from "../../api/types.ts";

export const getProducts = (q = "", signal?: AbortSignal) => apiFetch<Product[]>("/products", { query: { q }, signal });
export const getProduct = (id: string, signal?: AbortSignal) => apiFetch<Product>(`/products/${encodeURIComponent(id)}`, { signal });
export const createProduct = (input: ProductInput) => apiFetch<Product>("/products", { method: "POST", body: input });
export const updateProduct = (id: string, input: ProductInput) =>
  apiFetch<Product>(`/products/${encodeURIComponent(id)}`, { method: "PUT", body: input });
export const deleteProduct = (id: string) => apiFetch<void>(`/products/${encodeURIComponent(id)}`, { method: "DELETE" });
