// Task 03, part 1: load the products with a thunk.
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getProducts } from "../../src/data/api.ts";
import type { Product } from "../../src/data/products.ts";

export interface ProductsState {
  items: Product[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}
const initialState: ProductsState = { items: [], status: "idle", error: null };

/**
 * "products/fetch": calls getProducts() and returns the products.
 * Add a condition so the request is NOT sent while one is loading or after one succeeded.
 */
export const fetchProducts = createAsyncThunk<Product[], void, { state: { products: ProductsState } }>(
  "products/fetch",
  async () => {
    // TODO
    void getProducts;
    return [];
  },
);

/**
 * pending   → status "loading", error null
 * fulfilled → status "succeeded", items = the payload
 * rejected  → status "failed", error = action.error.message
 */
export const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // TODO: builder.addCase(fetchProducts.pending, …) and the other two
    void builder;
  },
});
