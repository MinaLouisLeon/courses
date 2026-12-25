// Homework six solution.
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { PRODUCTS, formatEGP, type Product } from "../../src/data/products.ts";
import { useLocalStorage } from "./useLocalStorage.ts";

export const STORAGE_KEY = "shoplite.wishlist";

export type WishlistAction = { type: "toggled"; id: string } | { type: "cleared" };

export function wishlistReducer(ids: string[], action: WishlistAction): string[] {
  switch (action.type) {
    case "toggled":
      if (ids.includes(action.id)) return ids.filter((id) => id !== action.id);
      return PRODUCTS.some((p) => p.id === action.id) ? [...ids, action.id] : ids;
    case "cleared":
      return [];
  }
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
  // The reducer's state lives in useLocalStorage, so it survives a reload; dispatch is a small function around it
  const [stored, setStored] = useLocalStorage<string[]>(STORAGE_KEY, []);
  const value = useMemo<WishlistValue>(() => {
    const ids = stored.filter((id) => PRODUCTS.some((p) => p.id === id)); // ignore products that no longer exist
    const products = ids.map((id) => PRODUCTS.find((p) => p.id === id)!);
    const dispatch = (action: WishlistAction) => setStored((current) => wishlistReducer(current, action));
    return {
      ids,
      products,
      total: products.reduce((sum, p) => sum + p.price, 0),
      has: (id) => ids.includes(id),
      toggle: (id) => dispatch({ type: "toggled", id }),
      clear: () => dispatch({ type: "cleared" }),
    };
  }, [stored, setStored]);
  return <WishlistContext value={value}>{children}</WishlistContext>;
}

export function useWishlist(): WishlistValue {
  const value = useContext(WishlistContext);
  if (!value) throw new Error("useWishlist must be used inside <WishlistProvider>");
  return value;
}

export function WishlistButton({ productId }: { productId: string }) {
  const { has, toggle } = useWishlist();
  const product = PRODUCTS.find((p) => p.id === productId)!;
  const saved = has(productId);
  return (
    <button type="button" aria-pressed={saved} onClick={() => toggle(productId)}>
      <span aria-hidden="true">{saved ? "♥" : "♡"}</span> <span className="visually-hidden">Save {product.name}</span>
    </button>
  );
}

export function WishlistLink() {
  const { ids } = useWishlist();
  return <a href="#wishlist">Wishlist ({ids.length})</a>;
}

export function WishlistPage() {
  const { products, total, toggle, clear } = useWishlist();
  if (products.length === 0) return <p>Your wishlist is empty.</p>;
  return (
    <section aria-labelledby="wishlist-title">
      <h2 id="wishlist-title">Your wishlist</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} · {formatEGP(p.price)}{p.stock === 0 ? " · Sold out" : ""}{" "}
            <button type="button" onClick={() => toggle(p.id)}>Remove {p.name}</button>
          </li>
        ))}
      </ul>
      <p>Total: {formatEGP(total)}</p>
      <button type="button" onClick={clear}>Clear the wishlist</button>
    </section>
  );
}
