// Given: the search slice. Don't change this file. Your saga (sagas.ts) does the searching.
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../../src/data/products.ts";

export interface SearchState {
  query: string;
  results: Product[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}
const initialState: SearchState = { query: "", results: [], status: "idle", error: null };

export const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    searchChanged(state, action: PayloadAction<string>) {
      state.query = action.payload;
      state.status = action.payload.trim() ? "loading" : "idle";
      if (!action.payload.trim()) state.results = [];
    },
    searchSucceeded(state, action: PayloadAction<Product[]>) {
      state.results = action.payload;
      state.status = "succeeded";
    },
    searchFailed(state, action: PayloadAction<string>) {
      state.status = "failed";
      state.error = action.payload;
    },
  },
});
export const { searchChanged, searchSucceeded, searchFailed } = searchSlice.actions;
