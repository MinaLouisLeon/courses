// Saving to localStorage (milestone 3, simplified for React in milestone 6). saveCart/loadCart and loadIds are pure;
// readStored/writeStored wrap localStorage, which can throw (private mode, storage full, blocked).
// Milestone 5's "cart:change" event is gone: in milestone 6 the Redux store tells React what changed.
import { isRecord } from "./validate.ts";
import type { Cart, CartLine } from "./types.ts";

export const CART_KEY = "shoplite-cart";
export const WISHLIST_KEY = "shoplite-wishlist";
export const THEME_KEY = "shoplite-theme";
export const AUTH_KEY = "shoplite-auth";

export const saveCart = (cart: Cart): string => JSON.stringify(cart);

const isValidLine = (line: unknown): line is CartLine =>
  isRecord(line) && typeof line.id === "string" && line.id !== "" && Number.isInteger(line.qty) && Number(line.qty) > 0;

/** Never throws: anything that isn't a list of valid lines is ignored. */
export function loadCart(text: string | null): CartLine[] {
  const data = parse(text);
  if (!Array.isArray(data)) return [];
  return data.filter(isValidLine).map(({ id, qty }) => ({ id, qty }));
}

/** The wishlist is a list of product ids. Duplicates and non-strings are dropped. */
export function loadIds(text: string | null): string[] {
  const data = parse(text);
  if (!Array.isArray(data)) return [];
  return [...new Set(data.filter((id): id is string => typeof id === "string" && id !== ""))];
}

function parse(text: string | null): unknown {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export function readStored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStored(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore: the shop still works for this visit
  }
}
