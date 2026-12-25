// RTK Query (checkpoint B): every request ShopLite makes. getProducts is done; add the others from the brief:
// getProduct(id), placeOrder (POST orders, invalidates the products it touched), getOrder(id), sendMessage.
import { createApi, fetchBaseQuery, type FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import type { SerializedError } from "@reduxjs/toolkit";
import { API_URL } from "./env.ts";
import { parseProducts } from "../lib/validate.ts";
import type { Product } from "../lib/types.ts";

export interface ApiProblem {
  message: string;
  fields: Record<string, string>;
}

export const shopApi = createApi({
  reducerPath: "shopApi",
  baseQuery: fetchBaseQuery({ baseUrl: new URL(API_URL, window.location.origin).href }),
  tagTypes: ["Product", "Order"],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => "products",
      transformResponse: (data: unknown) => parseProducts(data).products, // never trust data from the network
      providesTags: (products = []) => [{ type: "Product", id: "LIST" }, ...products.map((p) => ({ type: "Product" as const, id: p.id }))],
    }),
    // TODO: getProduct, placeOrder, getOrder, sendMessage
  }),
});

export const { useGetProductsQuery, usePrefetch } = shopApi;

/** Turns any RTK Query error into something to show. The API's errors look like { message, fields }. */
export function toProblem(error: FetchBaseQueryError | SerializedError | undefined): ApiProblem {
  if (error && "status" in error) {
    const data = error.data as Partial<ApiProblem> | undefined;
    if (typeof data?.message === "string") return { message: data.message, fields: data.fields ?? {} };
    if (error.status === "FETCH_ERROR") return { message: "We can't reach ShopLite. Check your connection and try again.", fields: {} };
    return { message: `Something went wrong (${String(error.status)}). Please try again.`, fields: {} };
  }
  return { message: error?.message ?? "Something went wrong. Please try again.", fields: {} };
}
