// Task 02, part 2 solution.
import { createContext, useContext, useMemo, useReducer, type ReactNode } from "react";
import { cartReducer, countOf, emptyCart, subtotalOf, type CartLine, type CartState } from "./cartReducer.ts";

export interface CartValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

export const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children, initial = emptyCart }: { children: ReactNode; initial?: CartState }) {
  const [state, dispatch] = useReducer(cartReducer, initial);
  const value = useMemo<CartValue>(
    () => ({
      lines: state.lines,
      count: countOf(state),
      subtotal: subtotalOf(state),
      add: (id) => dispatch({ type: "added", id }),
      setQty: (id, qty) => dispatch({ type: "qtyChanged", id, qty }),
      remove: (id) => dispatch({ type: "removed", id }),
      clear: () => dispatch({ type: "cleared" }),
    }),
    [state],
  );
  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside <CartProvider>");
  return value;
}
