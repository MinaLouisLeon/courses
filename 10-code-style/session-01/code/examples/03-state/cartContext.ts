// The cart's two contexts. Kept apart from the provider component (CartProvider.tsx) and the hooks (useCart.ts):
// a file with components exports only components, so Fast Refresh can keep state while you edit.
import { createContext, type Dispatch } from "react";
import type { CartAction, CartState } from "./cartReducer.ts";

export const CartStateContext = createContext<CartState | null>(null);
export const CartDispatchContext = createContext<Dispatch<CartAction> | null>(null);
