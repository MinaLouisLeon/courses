// The Redux store: three slices, RTK Query's cache, and a listener that saves the cart and wishlist.
import { combineSlices, configureStore, createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { shopApi } from "./api.ts";
import { cartReplaced, cartSlice, initialCartState } from "../features/cart/cartSlice.ts";
import { wishlistReplaced, wishlistSlice } from "../features/wishlist/wishlistSlice.ts";
import { uiSlice } from "../features/ui/uiSlice.ts";
// saveCart, writeStored, cartReplaced and wishlistReplaced are for the TODOs below
import { CART_KEY, WISHLIST_KEY, loadCart, loadIds, readStored } from "../lib/storage.ts";

const rootReducer = combineSlices(cartSlice, wishlistSlice, uiSlice, shopApi);
export type RootState = ReturnType<typeof rootReducer>;

// Save after every cart or wishlist change, except changes that came from another tab (already saved there)
const persistence = createListenerMiddleware();
persistence.startListening({
  predicate: (action, current, previous) => {
    const [now, before] = [current as RootState, previous as RootState];
    if (isAnyOf(cartReplaced, wishlistReplaced)(action)) return false;
    return now.cart.lines !== before.cart.lines || now.wishlist !== before.wishlist;
  },
  effect: (_action, _api) => {
    // TODO (checkpoint B): write the cart (saveCart) and the wishlist ids to localStorage with writeStored
  },
});

/** What localStorage holds now (an empty cart if it's blocked, missing or damaged). */
export const loadSavedState = (): Partial<RootState> => ({
  cart: { ...initialCartState, lines: loadCart(readStored(CART_KEY)) },
  wishlist: { ids: loadIds(readStored(WISHLIST_KEY)) },
});

/** A new store. The app makes one; every test makes its own, so tests can't affect each other. */
export function makeStore(preloadedState: Partial<RootState> = loadSavedState()) {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefault) => getDefault().prepend(persistence.middleware).concat(shopApi.middleware),
  });
  setupListeners(store.dispatch); // refetch when the tab gets focus back or the network returns
  return store;
}

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];

/** Keeps the cart and wishlist the same in every tab. Returns a function that stops listening. */
export function syncTabs(store: AppStore): () => void {
  const onStorage = (_event: StorageEvent) => {
    // TODO (checkpoint B): when event.key is CART_KEY or WISHLIST_KEY, dispatch cartReplaced / wishlistReplaced
    // with the new value, loaded with loadCart / loadIds
    void store; // delete this line once you use store
  };
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}
