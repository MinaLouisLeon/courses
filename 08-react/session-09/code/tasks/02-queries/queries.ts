// Task 02: server state with TanStack Query. See README.md.
import { useQuery } from "@tanstack/react-query";
import type { Product, ProductInput } from "../../src/api/types.ts";
import { getProducts } from "../../src/features/products/api.ts";

export const productKeys = {
  all: ["products"] as const,
  list: (q: string) => ["products", "list", q] as const,
  detail: (id: string) => ["products", "detail", id] as const,
};

export function useProducts(q: string) {
  // TODO: use productKeys.list(q), pass the signal to getProducts, and keep the previous data while loading
  return useQuery({ queryKey: ["products"], queryFn: () => getProducts(q) });
}

export function useProduct(id: string) {
  // TODO
  void id;
  return useQuery<Product>({ queryKey: ["todo"], queryFn: () => Promise.reject(new Error("TODO")) });
}

export function useUpdateProduct(id: string) {
  // TODO: a mutation that calls updateProduct, puts the saved product into the detail cache,
  // and invalidates every products query
  void id;
  return { mutate: (input: ProductInput) => void input, mutateAsync: async (input: ProductInput) => input, isPending: false };
}
