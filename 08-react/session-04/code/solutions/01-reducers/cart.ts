// Task 01 solution: a pure reducer, selectors and a store.
import { legacy_createStore } from "redux";
import { PRODUCTS } from "../../src/data/products.ts";
import type { CartAction } from "./actions.ts";

export interface CartItem {
  id: string;
  qty: number;
}
export interface CartState {
  items: CartItem[];
}
export const initialState: CartState = { items: [] };

const stockOf = (id: string) => PRODUCTS.find((p) => p.id === id)?.stock ?? 0;

export function cartReducer(state: CartState = initialState, action: CartAction | { type: string }): CartState {
  const a = action as CartAction;
  switch (a.type) {
    case "cart/itemAdded": {
      const { id } = a.payload;
      const existing = state.items.find((i) => i.id === id);
      const qty = (existing?.qty ?? 0) + 1;
      if (qty > stockOf(id)) return state;
      return existing
        ? { items: state.items.map((i) => (i.id === id ? { ...i, qty } : i)) }
        : { items: [...state.items, { id, qty }] };
    }
    case "cart/itemRemoved":
      return { items: state.items.filter((i) => i.id !== a.payload.id) };
    case "cart/quantityChanged": {
      const { id, qty } = a.payload;
      if (!state.items.some((i) => i.id === id)) return state;
      if (qty <= 0) return { items: state.items.filter((i) => i.id !== id) };
      return { items: state.items.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, stockOf(id)) } : i)) };
    }
    case "cart/cleared":
      return { items: [] };
    default:
      return state;
  }
}

export function selectCount(state: CartState): number {
  return state.items.reduce((sum, i) => sum + i.qty, 0);
}

export function selectSubtotal(state: CartState): number {
  return state.items.reduce((sum, i) => sum + i.qty * (PRODUCTS.find((p) => p.id === i.id)?.price ?? 0), 0);
}

export function createCartStore() {
  return legacy_createStore(cartReducer);
}
