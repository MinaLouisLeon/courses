// useReducer for state with several related values and named changes. The reducer is a pure function: it's tested
// without React, and every change the cart can go through is listed in one type.
export interface CartLine {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export interface CartState {
  lines: CartLine[];
  coupon: string | null;
}

export type CartAction =
  | { type: "added"; product: Omit<CartLine, "qty">; qty?: number }
  | { type: "qtyChanged"; id: string; qty: number }
  | { type: "removed"; id: string }
  | { type: "couponApplied"; code: string }
  | { type: "cleared" };

export const MAX_QTY = 5;
export const emptyCart: CartState = { lines: [], coupon: null };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "added": {
      const existing = state.lines.find((line) => line.id === action.product.id);
      const qty = Math.min(MAX_QTY, (existing?.qty ?? 0) + (action.qty ?? 1));
      const lines = existing
        ? state.lines.map((line) => (line.id === action.product.id ? { ...line, qty } : line))
        : [...state.lines, { ...action.product, qty }];
      return { ...state, lines };
    }
    case "qtyChanged":
      if (action.qty <= 0) return cartReducer(state, { type: "removed", id: action.id });
      return {
        ...state,
        lines: state.lines.map((line) =>
          line.id === action.id ? { ...line, qty: Math.min(MAX_QTY, action.qty) } : line,
        ),
      };
    case "removed": {
      const lines = state.lines.filter((line) => line.id !== action.id);
      return { lines, coupon: lines.length === 0 ? null : state.coupon }; // an empty cart has no coupon
    }
    case "couponApplied":
      return { ...state, coupon: action.code.trim().toUpperCase() };
    case "cleared":
      return emptyCart;
    default: {
      // If someone adds an action to CartAction and forgets it here, this line stops compiling
      const unhandled: never = action;
      return unhandled;
    }
  }
}

// Selectors: derived values, calculated from the state when they're needed
export const itemCount = (state: CartState) => state.lines.reduce((n, line) => n + line.qty, 0);
export const subtotal = (state: CartState) =>
  state.lines.reduce((sum, line) => sum + line.price * line.qty, 0);
