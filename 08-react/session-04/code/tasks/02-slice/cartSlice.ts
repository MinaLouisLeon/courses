// Task 02, part 1: the cart as a Redux Toolkit slice. With Immer you can "mutate" the draft state.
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
    /** payload: a product id. Same rules as task 01: +1 or a new item, never more than the stock. */
    itemAdded(state, action: PayloadAction<string>) {
      // TODO
      void state; void action; void stockOf;
    },
    /** payload: a product id */
    itemRemoved(state, action: PayloadAction<string>) {
      // TODO
      void state; void action;
    },
    /** payload: { id, qty }. qty <= 0 removes; otherwise set it, at most the stock. */
    quantityChanged(state, action: PayloadAction<{ id: string; qty: number }>) {
      // TODO
      void state; void action;
    },
    cartCleared() {
      // TODO
    },
  },
});

export const { itemAdded, itemRemoved, quantityChanged, cartCleared } = cartSlice.actions;
