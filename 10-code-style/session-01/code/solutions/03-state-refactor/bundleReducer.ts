// The bundle's state and every way it can change, as a pure function. Only the items are stored; the totals are
// worked out from them (summary), so nothing can disagree.
import { DISCOUNT_FROM, DISCOUNT_RATE, MAX_ITEMS, PRODUCTS, type Product } from "./bundle.ts";

export interface BundleItem {
  key: string; // the same product can be in the bundle twice, so each item needs its own key
  product: Product;
}

export interface BundleState {
  items: readonly BundleItem[];
  nextKey: number;
}

export type BundleAction = { type: "added"; productId: string } | { type: "removed"; key: string };

export const emptyBundle: BundleState = { items: [], nextKey: 1 };

export function bundleReducer(state: BundleState, action: BundleAction): BundleState {
  switch (action.type) {
    case "added": {
      const product = PRODUCTS.find((p) => p.id === action.productId);
      if (!product || state.items.length >= MAX_ITEMS) return state;
      const item = { key: `item-${state.nextKey}`, product };
      return { items: [...state.items, item], nextKey: state.nextKey + 1 };
    }
    case "removed":
      return { ...state, items: state.items.filter((item) => item.key !== action.key) };
    default: {
      const unhandled: never = action;
      return unhandled;
    }
  }
}

export function summary(state: BundleState) {
  const count = state.items.length;
  const subtotal = state.items.reduce((sum, item) => sum + item.product.price, 0);
  const discount = count >= DISCOUNT_FROM ? Math.round(subtotal * DISCOUNT_RATE) : 0;
  return { count, subtotal, discount, total: subtotal - discount, isFull: count >= MAX_ITEMS };
}
