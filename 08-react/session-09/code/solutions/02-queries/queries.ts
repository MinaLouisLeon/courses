// Task 02 solution. Server state with TanStack Query: caching, loading and error states, refetching, and keeping lists fresh.
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Product, ProductInput } from "../../src/api/types.ts";
import { createProduct, getProduct, getProducts, updateProduct } from "../../src/features/products/api.ts";

// Query keys in one place: ["products"] is the prefix for every product query, so one call invalidates them all
export const productKeys = {
  all: ["products"] as const,
  list: (q: string) => ["products", "list", q] as const,
  detail: (id: string) => ["products", "detail", id] as const,
};

export function useProducts(q: string) {
  return useQuery({
    queryKey: productKeys.list(q),
    queryFn: ({ signal }) => getProducts(q, signal), // TanStack Query cancels the request when the key changes
    placeholderData: keepPreviousData, // keep showing the last results while the next search loads
  });
}

export function useProduct(id: string) {
  return useQuery({ queryKey: productKeys.detail(id), queryFn: ({ signal }) => getProduct(id, signal) });
}

export function useUpdateProduct(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ProductInput) => updateProduct(id, input),
    onSuccess: (saved: Product) => {
      queryClient.setQueryData(productKeys.detail(id), saved); // the detail page shows the saved product at once
      return queryClient.invalidateQueries({ queryKey: productKeys.all }); // lists refetch in the background
    },
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createProduct,
    onSuccess: (saved: Product) => {
      queryClient.setQueryData(productKeys.detail(saved.id), saved);
      return queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
  });
}
