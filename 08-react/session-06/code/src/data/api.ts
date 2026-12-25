// A pretend server: searchProducts answers after a delay and can be cancelled with an AbortSignal, like fetch().
import { PRODUCTS, type Product } from "./products.ts";

/** How long each "request" takes, in ms. */
export const latency = { ms: 400 };
/** Some queries can be made slower than others, to show what happens when answers arrive out of order. */
export const slowQueries: Record<string, number> = {};
/** Set failures.next = true to make the next request fail. */
export const failures = { next: false };
/** Request counters (the tests read them). */
export const stats = { search: 0, aborted: 0 };

export function searchProducts(query: string, signal?: AbortSignal): Promise<Product[]> {
  stats.search++;
  const q = query.trim().toLowerCase();
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (failures.next) {
        failures.next = false;
        reject(new Error("Server unavailable"));
        return;
      }
      resolve(structuredClone(PRODUCTS.filter((p) => p.name.toLowerCase().includes(q))));
    }, slowQueries[q] ?? latency.ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      stats.aborted++;
      reject(new DOMException("The request was cancelled.", "AbortError"));
    });
  });
}

/** Back to the start (for tests). */
export function resetServer() {
  latency.ms = 400;
  failures.next = false;
  stats.search = 0;
  stats.aborted = 0;
  for (const key of Object.keys(slowQueries)) delete slowQueries[key];
}
