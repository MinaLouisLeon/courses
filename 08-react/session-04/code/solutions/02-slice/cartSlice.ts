// Task 02, part 1 solution: the cart slice.
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { PRODUCTS } from "../../src/data/products.ts";

export interface CartState {
  items: { id: string; qty: number }[];
}
const initialState: CartState = { items: [] };
const stockOf = (id: string) => PRODUCTS.find((p) => p.id === id)?.stock ?? 0;

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    itemAdded(state, action: PayloadAction<string>) {
      const id = action.payload;
      const item = state.items.find((i) => i.id === id);
      const qty = (item?.qty ?? 0) + 1;
      if (qty > stockOf(id)) return;
      if (item) item.qty = qty;
      else state.items.push({ id, qty });
    },
    itemRemoved(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    quantityChanged(state, action: PayloadAction<{ id: string; qty: number }>) {
      const { id, qty } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (!item) return;
      if (qty <= 0) state.items = state.items.filter((i) => i.id !== id);
      else item.qty = Math.min(qty, stockOf(id));
    },
    cartCleared() {
      return initialState;
    },
  },
});

export const { itemAdded, itemRemoved, quantityChanged, cartCleared } = cartSlice.actions;
