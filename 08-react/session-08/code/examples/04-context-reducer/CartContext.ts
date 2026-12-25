// Two contexts: one for the state, one for dispatch. dispatch never changes, so components that only change the
// cart (Add buttons) never re-render when it changes.
import { createContext, useContext, type Dispatch } from "react";
import type { CartAction, CartState } from "./cartReducer.ts";

export const CartStateContext = createContext<CartState | null>(null);
export const CartDispatchContext = createContext<Dispatch<CartAction> | null>(null);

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
