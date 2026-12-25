// Task 03: generics. Replace each "unknown" placeholder with a generic signature, and write the bodies.
// Run  npm test  (types.check.ts checks the exact types).

export type Product = { id: string; name: string; category: string; price: number; stock: number };

// 1. last: the last item of any array, or undefined.        last([1, 2]) → 2 (type number | undefined)
export function last(items: unknown): unknown {
  // TODO
}

// 2. pluck: one property from every item.                     pluck(products, "price") → number[]
export function pluck(items: unknown, key: unknown): unknown {
  // TODO
}

// 3. groupBy: group items by a key returned from a callback.  groupBy(products, (p) => p.category)
//    → { "Audio": [...], "Accessories": [...] }   Type: Record<K, T[]> where K extends PropertyKey
export function groupBy(items: unknown, keyOf: unknown): unknown {
  // TODO
}

// 4. Result<T, E = string>: { ok: true; value: T } | { ok: false; error: E }
//    and two helpers ok(value) and err(error)
export type Result = unknown; // TODO
export function ok(value: unknown): unknown {
  // TODO
}
export function err(error: unknown): unknown {
  // TODO
}

// 5. parseQty: "2" → ok(2); "0", "1.5", "two" → err("Quantity must be a whole number from 1 to 5"); also above 5
export function parseQty(text: string): Result {
  // TODO
}

// 6. A generic class Store<T>:
//    constructor(initial: T); get(): T; set(next: T): void; update(change: (current: T) => T): void;
//    subscribe(listener: (state: T) => void): () => void   (returns an unsubscribe function)
export class Store {
  // TODO
}
