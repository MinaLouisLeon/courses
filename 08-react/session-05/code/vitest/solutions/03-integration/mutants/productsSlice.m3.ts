// Mutant: a failed load keeps showing Loading…. Don't fix this file: your tests must FAIL with it.
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchProducts } from "../../../src/api/client.ts";
import type { Product } from "../../../src/data/products.ts";

interface ProductsState {
  items: Product[];
  status: "idle" | "loading" | "succeeded" | "failed";
}

export const loadProducts = createAsyncThunk<Product[], void, { state: { products: ProductsState } }>(
  "products/load",
  () => fetchProducts(),
  { condition: (_, { getState }) => getState().products.status !== "loading" && getState().products.status !== "succeeded" },
);

export const productsSlice = createSlice({
  name: "products",
  initialState: { items: [], status: "idle" } as ProductsState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(loadProducts.rejected, (state) => {
        state.status = "loading";
      });
  },
});
