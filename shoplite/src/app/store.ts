// The Redux store: three slices, RTK Query's cache, and a listener that saves the cart and wishlist.
import { combineSlices, configureStore, createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { shopApi } from "./api.ts";
import { cartReplaced, cartSlice, initialCartState } from "../features/cart/cartSlice.ts";
import { wishlistReplaced, wishlistSlice } from "../features/wishlist/wishlistSlice.ts";
import { uiSlice } from "../features/ui/uiSlice.ts";
import { authSlice, loadSession, signedIn, signedOut } from "../features/auth/authSlice.ts";
import { AUTH_KEY, CART_KEY, WISHLIST_KEY, loadCart, loadIds, readStored, saveCart, writeStored } from "../lib/storage.ts";

const rootReducer = combineSlices(cartSlice, wishlistSlice, uiSlice, authSlice, shopApi);
export type RootState = ReturnType<typeof rootReducer>;

// Save after every cart or wishlist change, except changes that came from another tab (already saved there)
const persistence = createListenerMiddleware();
persistence.startListening({
  predicate: (action, current, previous) => {
    const [now, before] = [current as RootState, previous as RootState];
    if (isAnyOf(cartReplaced, wishlistReplaced)(action)) return false;
    return now.cart.lines !== before.cart.lines || now.wishlist !== before.wishlist;
  },
  effect: (_action, api) => {
    const state = api.getState() as RootState;
    writeStored(CART_KEY, saveCart(state.cart.lines));
    writeStored(WISHLIST_KEY, JSON.stringify(state.wishlist.ids));
  },
});

// Keep the session (token + user) across reloads; on sign-out, also drop every cached answer (orders are private)
persistence.startListening({
  predicate: (_action, current, previous) => (current as RootState).auth !== (previous as RootState).auth,
  effect: (action, api) => {
    const { auth } = api.getState() as RootState;
    writeStored(AUTH_KEY, auth.token ? JSON.stringify(auth) : "");
    if (signedOut.match(action)) api.dispatch(shopApi.util.resetApiState());
  },
});

/** What localStorage holds now (an empty cart if it's blocked, missing or damaged). */
export const loadSavedState = (): Partial<RootState> => ({
  cart: { ...initialCartState, lines: loadCart(readStored(CART_KEY)) },
  wishlist: { ids: loadIds(readStored(WISHLIST_KEY)) },
  auth: loadSession(readStored(AUTH_KEY)),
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
  const onStorage = (event: StorageEvent) => {
    if (event.key === CART_KEY) store.dispatch(cartReplaced(loadCart(event.newValue)));
    if (event.key === WISHLIST_KEY) store.dispatch(wishlistReplaced(loadIds(event.newValue)));
    if (event.key === AUTH_KEY) {
      // Signed in or out in another tab: follow it
      const session = loadSession(event.newValue);
      store.dispatch(session.token && session.user ? signedIn({ token: session.token, user: session.user }) : signedOut());
    }
  };
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}
