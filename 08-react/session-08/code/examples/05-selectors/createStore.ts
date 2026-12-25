// A tiny store you can put in a context, with selectors: a component re-renders only when ITS slice changes.
// This is the idea behind Zustand, Redux's useSelector and use-context-selector.
import { createContext, useContext, useSyncExternalStore } from "react";

export interface Store<S> {
  get: () => S;
  set: (update: (state: S) => S) => void;
  subscribe: (listener: () => void) => () => void;
}

export function createStore<S>(initial: S): Store<S> {
  let state = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => state,
    set(update) {
      state = update(state);
      listeners.forEach((l) => l());
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

export interface ShopState {
  cartCount: number;
  wishlistCount: number;
  user: string;
}

// The context holds the STORE, which never changes: providing it never re-renders anything
export const ShopStoreContext = createContext<Store<ShopState> | null>(null);

export function useShop<T>(selector: (state: ShopState) => T): T {
  const store = useContext(ShopStoreContext);
  if (!store) throw new Error("useShop must be used inside <ShopStoreContext>");
  // Re-renders only when the selected value changes (Object.is). Select primitives, or memoize objects.
  return useSyncExternalStore(store.subscribe, () => selector(store.get()));
}

export function useShopStore(): Store<ShopState> {
  const store = useContext(ShopStoreContext);
  if (!store) throw new Error("useShopStore must be used inside <ShopStoreContext>");
  return store;
}
