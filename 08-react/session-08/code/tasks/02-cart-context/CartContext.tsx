// Task 02: the cart with useReducer and two contexts. See README.md.
import { createContext, type Dispatch, type ReactNode } from "react";
import type { CartAction, CartState } from "./cartReducer.ts";

export const STORAGE_KEY = "shoplite.cart";

export const CartStateContext = createContext<CartState | null>(null);
export const CartDispatchContext = createContext<Dispatch<CartAction> | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  return <>{children}</>; // TODO
}

export function useCart(): CartState {
  return []; // TODO
}

export function useCartDispatch(): Dispatch<CartAction> {
  return () => {}; // TODO
}
