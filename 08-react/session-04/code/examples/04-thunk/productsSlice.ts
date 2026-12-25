// Async logic with thunks: createAsyncThunk dispatches pending, then fulfilled or rejected.
import { configureStore, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../../src/data/api.ts";
import type { Product } from "../../src/data/products.ts";

interface ProductsState {
  items: Product[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

export const fetchProducts = createAsyncThunk<Product[], void, { state: { products: ProductsState } }>(
  "products/fetch",
  async () => getProducts(), // the returned value becomes action.payload of "products/fetch/fulfilled"
  // condition: skip the request when one is already running
  { condition: (_, { getState }) => getState().products.status !== "loading" },
);

const productsSlice = createSlice({
  name: "products",
  initialState: { items: [], status: "idle", error: null } as ProductsState,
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

export const makeStore = () => configureStore({ reducer: { products: productsSlice.reducer } });
type Store = ReturnType<typeof makeStore>;
export const useAppDispatch = useDispatch.withTypes<Store["dispatch"]>();
export const useAppSelector = useSelector.withTypes<ReturnType<Store["getState"]>>();

// A hand-written thunk: a function that receives dispatch and getState (what createAsyncThunk generates for you)
export const logProductCount = () => (_dispatch: Store["dispatch"], getState: Store["getState"]) => {
  console.log("Products loaded:", getState().products.items.length);
};
