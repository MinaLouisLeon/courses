// Homework six: ShopLite's wishlist. See README.md for everything it must do.
import { createContext, type ReactNode } from "react";
import { PRODUCTS, type Product } from "../../src/data/products.ts";
// import { useLocalStorage } from "./useLocalStorage.ts";

export const STORAGE_KEY = "shoplite.wishlist";

export type WishlistAction = { type: "toggled"; id: string } | { type: "cleared" };

/** Pure: the ids, in the order they were saved. */
export function wishlistReducer(ids: string[], action: WishlistAction): string[] {
  void action; // TODO
  return ids;
}

export interface WishlistValue {
  ids: string[];
  products: Product[];
  total: number;
  has: (id: string) => boolean;
  toggle: (id: string) => void;
  clear: () => void;
}

export const WishlistContext = createContext<WishlistValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  void PRODUCTS; // TODO
  return <>{children}</>;
}

export function useWishlist(): WishlistValue {
  // TODO
  return { ids: [], products: [], total: 0, has: () => false, toggle() {}, clear() {} };
}

export function WishlistButton({ productId }: { productId: string }) {
  void productId; // TODO
  return null;
}

export function WishlistLink() {
  return null; // TODO
}

export function WishlistPage() {
  return null; // TODO
}
