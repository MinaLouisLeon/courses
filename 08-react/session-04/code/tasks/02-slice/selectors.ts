// Task 02, part 2: selectors. selectLines and selectSubtotal must be MEMOIZED with createSelector.
import { createSelector } from "@reduxjs/toolkit";
import { PRODUCTS, type Product } from "../../src/data/products.ts";
import type { RootState } from "./store.ts";

export interface CartLine {
  product: Product;
  qty: number;
  lineTotal: number;
}

/** The cart's items array */
export const selectItems = (state: RootState) => state.cart.items;

/** Total quantity */
export const selectCount = (state: RootState): number => {
  // TODO
  void state;
  return 0;
};

/** One line per item, with its product from PRODUCTS and price × qty. Memoized: the same array until the items change. */
export const selectLines = createSelector([selectItems], (items): CartLine[] => {
  // TODO
  void items; void PRODUCTS;
  return [];
});

/** The sum of the line totals (memoized, from selectLines) */
export const selectSubtotal = createSelector([selectLines], (lines): number => {
  // TODO
  void lines;
  return 0;
});
