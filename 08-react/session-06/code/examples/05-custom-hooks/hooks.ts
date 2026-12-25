// Custom hooks: functions whose names start with "use" and that call other hooks. They share LOGIC, not state:
// every component that calls one gets its own copy of the state inside it.
import { useCallback, useDebugValue, useEffect, useState, useSyncExternalStore } from "react";
import { searchProducts } from "../../src/data/api.ts";
import type { Product } from "../../src/data/products.ts";

/** [on, toggle, setOn] */
export function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn((v) => !v), []); // the same function on every render
  return [on, toggle, setOn] as const;
}

/** Like useState, but the value is kept in localStorage under `key`. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initial : (JSON.parse(saved) as T);
    } catch {
      return initial; // missing, unreadable or blocked storage
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or blocked: keep working in memory
    }
  }, [key, value]);
  return [value, setValue] as const;
}

/** The value, but only after it has stopped changing for `ms` milliseconds. */
export function useDebouncedValue<T>(value: T, ms = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(id); // a new value before the time is up cancels the old timer
  }, [value, ms]);
  return debounced;
}

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

/** true while the browser is online. useSyncExternalStore reads a value that lives outside React. */
export function useOnlineStatus() {
  const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true);
  useDebugValue(online ? "online" : "offline"); // shown next to the hook in React DevTools
  return online;
}

export type SearchState =
  | { status: "idle" | "loading"; products: Product[] }
  | { status: "success"; products: Product[] }
  | { status: "error"; products: Product[]; error: string };

/** Searches the products as `query` changes, cancelling requests that are no longer needed. */
export function useProductSearch(query: string): SearchState {
  // The last answer, and which query it answers. "idle" and "loading" aren't stored: they're worked out below.
  const [answer, setAnswer] = useState<{ query: string; state: SearchState } | null>(null);
  useEffect(() => {
    if (!query.trim()) return;
    const controller = new AbortController();
    searchProducts(query, controller.signal).then(
      (products) => setAnswer({ query, state: { status: "success", products } }),
      (error: unknown) => {
        if (controller.signal.aborted) return; // cancelled on purpose
        const message = error instanceof Error ? error.message : String(error);
        setAnswer({ query, state: { status: "error", products: [], error: message } });
      },
    );
    return () => controller.abort(); // the query changed or the component left: the old answer must not win
  }, [query]);

  if (!query.trim()) return { status: "idle", products: [] };
  if (answer?.query !== query) return { status: "loading", products: answer?.state.products ?? [] }; // keep the old list while loading
  return answer.state;
}
