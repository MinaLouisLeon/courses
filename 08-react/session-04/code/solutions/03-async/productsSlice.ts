// Task 03, part 1 solution: a thunk with a condition, and its three cases.
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getProducts } from "../../src/data/api.ts";
import type { Product } from "../../src/data/products.ts";

export interface ProductsState {
  items: Product[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}
const initialState: ProductsState = { items: [], status: "idle", error: null };

export const fetchProducts = createAsyncThunk<Product[], void, { state: { products: ProductsState } }>(
  "products/fetch",
  async () => getProducts(),
  {
    condition: (_, { getState }) => {
      const { status } = getState().products;
      return status !== "loading" && status !== "succeeded";
    },
  },
);

export const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unknown error";
      });
  },
});
