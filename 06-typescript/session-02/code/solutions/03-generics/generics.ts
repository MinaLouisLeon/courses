// Solution: Task 03
export type Product = { id: string; name: string; category: string; price: number; stock: number };

export function last<T>(items: readonly T[]): T | undefined {
  return items.at(-1);
}

export function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

export function groupBy<T, K extends PropertyKey>(items: readonly T[], keyOf: (item: T) => K): Record<K, T[]> {
  const groups = {} as Record<K, T[]>;
  for (const item of items) {
    const key = keyOf(item);
    (groups[key] ??= []).push(item);
  }
  return groups;
}

export type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}
export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

export function parseQty(text: string): Result<number> {
  const qty = Number(text);
  if (!Number.isInteger(qty) || qty < 1 || qty > 5) return err("Quantity must be a whole number from 1 to 5");
  return ok(qty);
}

export class Store<T> {
  #state: T;
  #listeners: ((state: T) => void)[] = [];

  constructor(initial: T) {
    this.#state = initial;
  }
  get(): T {
    return this.#state;
  }
  set(next: T): void {
    this.#state = next;
    for (const listener of this.#listeners) listener(next);
  }
  update(change: (current: T) => T): void {
    this.set(change(this.#state));
  }
  subscribe(listener: (state: T) => void): () => void {
    this.#listeners.push(listener);
    return () => {
      this.#listeners = this.#listeners.filter((l) => l !== listener);
    };
  }
}
