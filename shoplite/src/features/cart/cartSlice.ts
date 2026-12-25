// The cart in Redux Toolkit. The rules are milestone 3's pure functions (lib/cart.ts): the slice only decides
// when to call them. createSlice uses Immer, but these reducers return new arrays, as the pure functions do.
import { createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { addItem, cartCount, cartLines, removeItem, restoreItem, setQty } from "../../lib/cart.ts";
import type { CartLine, Product } from "../../lib/types.ts";

export interface CartState {
  lines: CartLine[];
  /** The last line removed and where it was, for Undo. */
  lastRemoved: { line: CartLine; index: number } | null;
}

export const initialCartState: CartState = { lines: [], lastRemoved: null };

export const cartSlice = createSlice({
  name: "cart",
  initialState: initialCartState,
  reducers: {
    itemAdded(state, action: PayloadAction<{ id: string; qty?: number }>) {
      state.lines = addItem(state.lines, action.payload.id, action.payload.qty ?? 1);
      state.lastRemoved = null;
    },
    quantitySet(state, action: PayloadAction<{ id: string; qty: number }>) {
      state.lines = setQty(state.lines, action.payload.id, action.payload.qty);
    },
    itemRemoved(state, action: PayloadAction<string>) {
      const index = state.lines.findIndex((l) => l.id === action.payload);
      const line = state.lines[index];
      if (!line) return;
      state.lastRemoved = { line: { ...line }, index };
      state.lines = removeItem(state.lines, action.payload);
    },
    removalUndone(state) {
      if (!state.lastRemoved) return;
      state.lines = restoreItem(state.lines, state.lastRemoved.line, state.lastRemoved.index);
      state.lastRemoved = null;
    },
    cartCleared() {
      return initialCartState;
    },
    /** Another tab changed the cart (the "storage" event). */
    cartReplaced(state, action: PayloadAction<CartLine[]>) {
      state.lines = action.payload;
      state.lastRemoved = null;
    },
  },
  selectors: {
    selectLines: (state) => state.lines,
    selectLastRemoved: (state) => state.lastRemoved,
    selectCartCount: (state) => cartCount(state.lines),
  },
});

export const { itemAdded, quantitySet, itemRemoved, removalUndone, cartCleared, cartReplaced } = cartSlice.actions;
export const { selectLines, selectLastRemoved, selectCartCount } = cartSlice.selectors;

/** The cart joined with the catalogue. Memoized: the same lines and products give the same array. */
export const selectCartRows = createSelector(
  [selectLines, (_state: unknown, products: readonly Product[]) => products],
  (lines, products) => cartLines(lines, products),
);
