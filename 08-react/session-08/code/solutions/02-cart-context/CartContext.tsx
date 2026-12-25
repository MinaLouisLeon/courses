// Task 02 solution.
import { createContext, useContext, useEffect, useReducer, type Dispatch, type ReactNode } from "react";
import { cartReducer, type CartAction, type CartState } from "./cartReducer.ts";

export const STORAGE_KEY = "shoplite.cart";

export const CartStateContext = createContext<CartState | null>(null);
export const CartDispatchContext = createContext<Dispatch<CartAction> | null>(null);

function load(): CartState {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? (saved as CartState) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, undefined, load);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);
  return (
    <CartStateContext value={lines}>
      <CartDispatchContext value={dispatch}>{children}</CartDispatchContext>
    </CartStateContext>
  );
}

export function useCart(): CartState {
  const lines = useContext(CartStateContext);
  if (!lines) throw new Error("useCart must be used inside <CartProvider>");
  return lines;
}

export function useCartDispatch(): Dispatch<CartAction> {
  const dispatch = useContext(CartDispatchContext);
  if (!dispatch) throw new Error("useCartDispatch must be used inside <CartProvider>");
  return dispatch;
}
