// A reducer: every way the cart can change, in one pure function.  (next state) = reducer(state, action)
import { PRODUCTS } from "../../src/data/products.ts";

export interface CartLine {
  id: string;
  qty: number;
}
export interface CartState {
  lines: CartLine[];
}

// A discriminated union: TypeScript knows which fields each action has from its "type"
export type CartAction =
  | { type: "added"; id: string }
  | { type: "qtyChanged"; id: string; qty: number }
  | { type: "removed"; id: string }
  | { type: "cleared" };

export const emptyCart: CartState = { lines: [] };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "added": {
      const line = state.lines.find((l) => l.id === action.id);
      return line
        ? { lines: state.lines.map((l) => (l.id === action.id ? { ...l, qty: l.qty + 1 } : l)) }
        : { lines: [...state.lines, { id: action.id, qty: 1 }] };
    }
    case "qtyChanged":
      return action.qty <= 0
        ? { lines: state.lines.filter((l) => l.id !== action.id) }
        : { lines: state.lines.map((l) => (l.id === action.id ? { ...l, qty: action.qty } : l)) };
    case "removed":
      return { lines: state.lines.filter((l) => l.id !== action.id) };
    case "cleared":
      return emptyCart;
    default: {
      const unknown: never = action; // a compile error if an action type isn't handled
      throw new Error(`Unknown action: ${JSON.stringify(unknown)}`);
    }
  }
}

export const countOf = (state: CartState) => state.lines.reduce((n, l) => n + l.qty, 0);
export const subtotalOf = (state: CartState) =>
  state.lines.reduce((sum, l) => sum + (PRODUCTS.find((p) => p.id === l.id)?.price ?? 0) * l.qty, 0);
