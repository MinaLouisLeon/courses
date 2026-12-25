// Task 02, part 1 solution.
import { PRODUCTS } from "../../src/data/products.ts";

export interface CartLine {
  id: string;
  qty: number;
}
export interface CartState {
  lines: CartLine[];
}
export type CartAction =
  | { type: "added"; id: string }
  | { type: "qtyChanged"; id: string; qty: number }
  | { type: "removed"; id: string }
  | { type: "cleared" };

export const emptyCart: CartState = { lines: [] };
export const stockOf = (id: string) => PRODUCTS.find((p) => p.id === id)?.stock ?? 0;

function setQty(state: CartState, id: string, qty: number): CartState {
  const capped = Math.min(qty, stockOf(id));
  if (capped <= 0) return { lines: state.lines.filter((l) => l.id !== id) };
  return state.lines.some((l) => l.id === id)
    ? { lines: state.lines.map((l) => (l.id === id ? { ...l, qty: capped } : l)) }
    : { lines: [...state.lines, { id, qty: capped }] };
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "added": {
      const current = state.lines.find((l) => l.id === action.id)?.qty ?? 0;
      return current >= stockOf(action.id) ? state : setQty(state, action.id, current + 1);
    }
    case "qtyChanged":
      return state.lines.some((l) => l.id === action.id) ? setQty(state, action.id, action.qty) : state;
    case "removed":
      return { lines: state.lines.filter((l) => l.id !== action.id) };
    case "cleared":
      return emptyCart;
  }
}

export const countOf = (state: CartState) => state.lines.reduce((n, l) => n + l.qty, 0);

export const subtotalOf = (state: CartState) =>
  state.lines.reduce((sum, l) => sum + (PRODUCTS.find((p) => p.id === l.id)?.price ?? 0) * l.qty, 0);
