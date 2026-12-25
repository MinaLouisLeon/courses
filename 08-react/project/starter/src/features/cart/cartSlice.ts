// The cart in Redux Toolkit (checkpoint B). Use milestone 3's pure functions from lib/cart.ts in each reducer:
// the slice decides when to call them, the functions know the rules. cartSlice.test.ts says what each one must do.
import { createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { cartCount, cartLines } from "../../lib/cart.ts";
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
    // TODO: addItem(state.lines, id, qty ?? 1); adding forgets lastRemoved
    itemAdded(_state, _action: PayloadAction<{ id: string; qty?: number }>) {},
    // TODO: setQty
    quantitySet(_state, _action: PayloadAction<{ id: string; qty: number }>) {},
    // TODO: remember the line and its index in lastRemoved, then removeItem
    itemRemoved(_state, _action: PayloadAction<string>) {},
    // TODO: restoreItem at lastRemoved.index, then forget it
    removalUndone(_state) {},
    // TODO: back to initialCartState
    cartCleared() {},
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

/** The cart joined with the catalogue, memoized with createSelector. */
export const selectCartRows = createSelector(
  [selectLines, (_state: unknown, products: readonly Product[]) => products],
  (lines, products) => cartLines(lines, products),
);
