// The cart slice: reducers, selectors, saving to localStorage and following other tabs.
import { makeStore, loadSavedState, syncTabs } from "../../app/store.ts";
import { CART_KEY } from "../../lib/storage.ts";
import { cartCleared, cartSlice, initialCartState, itemAdded, itemRemoved, quantitySet, removalUndone, selectCartCount, selectCartRows } from "./cartSlice.ts";
import type { Product } from "../../lib/types.ts";

const reduce = cartSlice.reducer;
const product = (id: string, price: number) => ({ id, price, name: id }) as Product;

describe("cart reducers", () => {
  it("adds items and caps each line at 5", () => {
    let state = reduce(initialCartState, itemAdded({ id: "mouse" }));
    state = reduce(state, itemAdded({ id: "mouse", qty: 9 }));
    expect(state.lines).toEqual([{ id: "mouse", qty: 5 }]);
  });

  it("removes a line and puts it back where it was with Undo", () => {
    const start = { lines: [{ id: "a", qty: 1 }, { id: "b", qty: 2 }, { id: "c", qty: 1 }], lastRemoved: null };
    const removed = reduce(start, itemRemoved("b"));
    expect(removed.lines.map((l) => l.id)).toEqual(["a", "c"]);
    expect(removed.lastRemoved).toEqual({ line: { id: "b", qty: 2 }, index: 1 });
    expect(reduce(removed, removalUndone()).lines).toEqual(start.lines);
  });

  it("sets quantities (0 removes the line) and clears", () => {
    const start = { lines: [{ id: "a", qty: 1 }], lastRemoved: null };
    expect(reduce(start, quantitySet({ id: "a", qty: 3 })).lines).toEqual([{ id: "a", qty: 3 }]);
    expect(reduce(start, quantitySet({ id: "a", qty: 0 })).lines).toEqual([]);
    expect(reduce(start, cartCleared())).toEqual(initialCartState);
  });

  it("never changes the state it's given", () => {
    const start = Object.freeze({ lines: Object.freeze([Object.freeze({ id: "a", qty: 1 })]), lastRemoved: null });
    expect(() => reduce(start as never, itemAdded({ id: "a" }))).not.toThrow();
    expect(start.lines[0]?.qty).toBe(1);
  });
});

describe("cart selectors", () => {
  it("counts items and joins lines with products, memoized", () => {
    const store = makeStore({ cart: { lines: [{ id: "a", qty: 2 }, { id: "gone", qty: 1 }], lastRemoved: null } });
    const products = [product("a", 100)];
    const state = store.getState();
    expect(selectCartCount(state)).toBe(3);
    const rows = selectCartRows(state, products);
    expect(rows.map((r) => [r.id, r.total])).toEqual([["a", 200]]);
    expect(selectCartRows(state, products)).toBe(rows); // same inputs, same array: no needless re-renders
  });
});

describe("saving the cart", () => {
  it("writes the cart to localStorage after each change", () => {
    const store = makeStore({});
    store.dispatch(itemAdded({ id: "lamp", qty: 2 }));
    expect(JSON.parse(localStorage.getItem(CART_KEY) ?? "[]")).toEqual([{ id: "lamp", qty: 2 }]);
  });

  it("starts from what was saved, ignoring damaged data", () => {
    localStorage.setItem(CART_KEY, '[{"id":"hub","qty":1},{"id":"x","qty":-1}]');
    expect(loadSavedState().cart?.lines).toEqual([{ id: "hub", qty: 1 }]);
    localStorage.setItem(CART_KEY, "not json");
    expect(loadSavedState().cart?.lines).toEqual([]);
  });

  it("follows changes made in another tab", () => {
    const store = makeStore({});
    const stop = syncTabs(store);
    window.dispatchEvent(new StorageEvent("storage", { key: CART_KEY, newValue: '[{"id":"mouse","qty":4}]' }));
    expect(store.getState().cart.lines).toEqual([{ id: "mouse", qty: 4 }]);
    stop();
    window.dispatchEvent(new StorageEvent("storage", { key: CART_KEY, newValue: "[]" }));
    expect(store.getState().cart.lines).toHaveLength(1); // no longer listening
  });
});
