// The cart's reducer (Session 6). Pure: no side effects.
import { PRODUCTS } from "../../src/data/products.ts";

export interface CartLine {
  id: string;
  qty: number;
}
export type CartState = CartLine[];
export type CartAction =
  | { type: "added"; id: string }
  | { type: "qtyChanged"; id: string; qty: number }
  | { type: "removed"; id: string }
  | { type: "cleared" };

export function cartReducer(lines: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "added":
      return lines.some((l) => l.id === action.id)
        ? lines.map((l) => (l.id === action.id ? { ...l, qty: l.qty + 1 } : l))
        : [...lines, { id: action.id, qty: 1 }];
    case "qtyChanged":
      return action.qty <= 0
        ? lines.filter((l) => l.id !== action.id)
        : lines.map((l) => (l.id === action.id ? { ...l, qty: action.qty } : l));
    case "removed":
      return lines.filter((l) => l.id !== action.id);
    case "cleared":
      return [];
  }
}

export const countOf = (lines: CartState) => lines.reduce((n, l) => n + l.qty, 0);
export const subtotalOf = (lines: CartState) =>
  lines.reduce((sum, l) => sum + (PRODUCTS.find((p) => p.id === l.id)?.price ?? 0) * l.qty, 0);
