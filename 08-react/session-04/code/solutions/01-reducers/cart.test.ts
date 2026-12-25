import { describe, expect, it } from "vitest";
import { cartCleared, itemAdded, itemRemoved, quantityChanged } from "./actions.ts";
import { cartReducer, createCartStore, initialState, selectCount, selectSubtotal, type CartState } from "./cart.ts";

// Object.freeze makes any accidental mutation throw (in strict mode), proving the reducer is pure
const freeze = (state: CartState): CartState => Object.freeze({ items: Object.freeze(state.items.map((i) => Object.freeze({ ...i }))) as never });
const cart = (...items: [string, number][]) => freeze({ items: items.map(([id, qty]) => ({ id, qty })) });

describe("cartReducer", () => {
  it("starts empty and returns the same state for unknown actions", () => {
    const state = cartReducer(undefined, { type: "@@INIT" });
    expect(state).toEqual({ items: [] });
    expect(cartReducer(state, { type: "something/else" })).toBe(state);
    expect(initialState).toEqual({ items: [] });
  });
  it("adds new items and increases existing ones, without mutating", () => {
    const before = cart(["lamp", 1]);
    const after = cartReducer(before, itemAdded("lamp"));
    expect(after).toEqual({ items: [{ id: "lamp", qty: 2 }] });
    expect(after).not.toBe(before);
    expect(cartReducer(after, itemAdded("mouse")).items).toEqual([{ id: "lamp", qty: 2 }, { id: "mouse", qty: 1 }]);
  });
  it("respects the stock (lamp: 8, headphones: 0)", () => {
    expect(cartReducer(cart(["lamp", 8]), itemAdded("lamp")).items).toEqual([{ id: "lamp", qty: 8 }]);
    expect(cartReducer(cart(), itemAdded("headphones")).items).toEqual([]);
  });
  it("removes items and clears the cart", () => {
    expect(cartReducer(cart(["lamp", 2], ["hub", 1]), itemRemoved("lamp")).items).toEqual([{ id: "hub", qty: 1 }]);
    expect(cartReducer(cart(["lamp", 2], ["hub", 1]), cartCleared())).toEqual({ items: [] });
  });
  it("changes quantities: 0 removes, the stock caps, unknown ids change nothing", () => {
    const state = cart(["lamp", 2], ["hub", 1]);
    expect(cartReducer(state, quantityChanged("hub", 5)).items).toEqual([{ id: "lamp", qty: 2 }, { id: "hub", qty: 5 }]);
    expect(cartReducer(state, quantityChanged("lamp", 0)).items).toEqual([{ id: "hub", qty: 1 }]);
    expect(cartReducer(state, quantityChanged("lamp", 99)).items[0]).toEqual({ id: "lamp", qty: 8 });
    expect(cartReducer(state, quantityChanged("mouse", 3))).toBe(state);
  });
});

describe("selectors", () => {
  it("count and subtotal", () => {
    const state = cart(["lamp", 2], ["mouse", 1]);
    expect(selectCount(state)).toBe(3);
    expect(selectSubtotal(state)).toBe(2 * 650 + 350);
    expect(selectCount(cart())).toBe(0);
  });
});

describe("createCartStore", () => {
  it("dispatches actions through the reducer and notifies subscribers", () => {
    const store = createCartStore();
    const seen: number[] = [];
    const unsubscribe = store.subscribe(() => seen.push(selectCount(store.getState())));
    store.dispatch(itemAdded("lamp"));
    store.dispatch(itemAdded("lamp"));
    store.dispatch(itemAdded("keyboard"));
    expect(store.getState().items).toEqual([{ id: "lamp", qty: 2 }, { id: "keyboard", qty: 1 }]);
    expect(seen).toEqual([1, 2, 3]);
    unsubscribe();
    store.dispatch(cartCleared());
    expect(seen).toHaveLength(3);
    expect(selectSubtotal(store.getState())).toBe(0);
  });
});
