// Task 01: a reducer, selectors and a store, written by hand.
import { legacy_createStore } from "redux";
import { PRODUCTS } from "../../src/data/products.ts";
import type { CartAction } from "./actions.ts";

export interface CartItem {
  id: string;
  qty: number;
}
export interface CartState {
  items: CartItem[];
}
export const initialState: CartState = { items: [] };

/**
 * The cart reducer. PURE: never change `state` or its arrays/objects; return new ones.
 *   cart/itemAdded        qty + 1 if the product is already in the cart, else a new item with qty 1.
 *                         Never more than the product's stock; a product with stock 0 can't be added.
 *   cart/itemRemoved      remove that item
 *   cart/quantityChanged  qty <= 0 removes the item; otherwise set qty (at most the stock). Unknown ids: no change.
 *   cart/cleared          an empty cart
 *   anything else         return the SAME state object
 */
export function cartReducer(state: CartState = initialState, action: CartAction | { type: string }): CartState {
  // TODO (tip: const a = action as CartAction; switch (a.type) { … })
  void action;
  return state;
}

/** Total number of items: 2 lamps + 1 mouse = 3 */
export function selectCount(state: CartState): number {
  // TODO
  void state;
  return 0;
}

/** Sum of price × qty, with prices from PRODUCTS */
export function selectSubtotal(state: CartState): number {
  // TODO
  void state;
  void PRODUCTS;
  return 0;
}

/** A Redux store for the cart: legacy_createStore(cartReducer) */
export function createCartStore() {
  // TODO
  return legacy_createStore((state: CartState = initialState) => state);
}
