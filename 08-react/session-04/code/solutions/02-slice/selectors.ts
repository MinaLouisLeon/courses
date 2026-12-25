// Task 02, part 2 solution: memoized selectors.
import { createSelector } from "@reduxjs/toolkit";
import { PRODUCTS, type Product } from "../../src/data/products.ts";
import type { RootState } from "./store.ts";

export interface CartLine {
  product: Product;
  qty: number;
  lineTotal: number;
}

export const selectItems = (state: RootState) => state.cart.items;

export const selectCount = (state: RootState): number => state.cart.items.reduce((sum, i) => sum + i.qty, 0);

export const selectLines = createSelector([selectItems], (items): CartLine[] =>
  items.map((i) => {
    const product = PRODUCTS.find((p) => p.id === i.id)!;
    return { product, qty: i.qty, lineTotal: product.price * i.qty };
  }),
);

export const selectSubtotal = createSelector([selectLines], (lines): number =>
  lines.reduce((sum, l) => sum + l.lineTotal, 0),
);
