// Mutant: adding a product again replaces its quantity. Don't fix this file: your tests must FAIL with it.
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartLine } from "../../../src/lib/cart.ts";

export const cartSlice = createSlice({
  name: "cart",
  initialState: { lines: [] as CartLine[] },
  reducers: {
    itemAdded(state, action: PayloadAction<CartLine>) {
      const line = state.lines.find((l) => l.id === action.payload.id);
      if (line) line.qty = action.payload.qty;
      else state.lines.push({ ...action.payload });
    },
    itemRemoved(state, action: PayloadAction<string>) {
      state.lines = state.lines.filter((l) => l.id !== action.payload);
    },
  },
});
export const { itemAdded, itemRemoved } = cartSlice.actions;
