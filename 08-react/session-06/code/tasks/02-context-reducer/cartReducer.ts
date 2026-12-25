// Task 02, part 1: the cart reducer. Pure: return a NEW state, never change `state` (the tests freeze it).
//  added       { id }       → +1, or a new line with qty 1; never above the product's stock
//  qtyChanged  { id, qty }  → set the quantity, capped at the stock; 0 or less removes the line
//  removed     { id }       → remove the line
//  cleared                  → no lines
import { PRODUCTS } from "../../src/data/products.ts";

export interface CartLine {
  id: string;
  qty: number;
}
export interface CartState {
  lines: CartLine[];
}
export type CartAction =
  | { type: "added"; id: string }
  | { type: "qtyChanged"; id: string; qty: number }
  | { type: "removed"; id: string }
  | { type: "cleared" };

export const emptyCart: CartState = { lines: [] };
export const stockOf = (id: string) => PRODUCTS.find((p) => p.id === id)?.stock ?? 0;

export function cartReducer(state: CartState, action: CartAction): CartState {
  // TODO
  void action;
  return state;
}

/** Number of items (sum of quantities). */
export function countOf(state: CartState): number {
  // TODO
  void state;
  return 0;
}

/** Sum of price × qty, in EGP. */
export function subtotalOf(state: CartState): number {
  // TODO
  void state;
  return 0;
}
