// Redux Toolkit: createSlice writes the action types, the action creators and the reducer for you.
import { createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { PRODUCTS } from "../../src/data/products.ts";

export interface CartState {
  items: { id: string; qty: number }[];
}
const initialState: CartState = { items: [] };

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Immer lets you "mutate" the draft: it produces a new immutable state for you
    itemAdded(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.qty++;
      else state.items.push({ id: action.payload, qty: 1 });
    },
    quantityChanged(state, action: PayloadAction<{ id: string; qty: number }>) {
      const { id, qty } = action.payload;
      if (qty <= 0) state.items = state.items.filter((i) => i.id !== id);
      else {
        const item = state.items.find((i) => i.id === id);
        if (item) item.qty = qty;
      }
    },
    cartCleared() {
      return initialState; // or return a whole new state
    },
  },
  // Selectors that belong to the slice receive the slice's own state
  selectors: {
    selectCount: (cart) => cart.items.reduce((sum, i) => sum + i.qty, 0),
  },
});

export const { itemAdded, quantityChanged, cartCleared } = cartSlice.actions; // itemAdded("lamp") → { type: "cart/itemAdded", payload: "lamp" }
export const { selectCount } = cartSlice.selectors;

// A memoized selector: recomputed only when state.cart.items changes
export const selectLines = createSelector([(state: { cart: CartState }) => state.cart.items], (items) =>
  items.map((i) => {
    const product = PRODUCTS.find((p) => p.id === i.id)!;
    return { ...i, name: product.name, lineTotal: product.price * i.qty };
  }),
);
export const selectSubtotal = createSelector([selectLines], (lines) => lines.reduce((sum, l) => sum + l.lineTotal, 0));
