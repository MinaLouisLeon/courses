// repository.ts — a generic in-memory repository
import type { Entity } from "./types.ts";

export class Repository<T extends Entity> {
  #items = new Map<string, T>();

  add(item: T): boolean {
    if (this.#items.has(item.id)) return false;
    this.#items.set(item.id, item);
    return true;
  }

  get(id: string): T | undefined {
    return this.#items.get(id);
  }

  update(id: string, patch: Partial<Omit<T, "id">>): T | undefined {
    const current = this.#items.get(id);
    if (current === undefined) return undefined;
    const next = { ...current, ...patch };
    this.#items.set(id, next);
    return next;
  }

  remove(id: string): boolean {
    return this.#items.delete(id);
  }

  all(): T[] {
    return [...this.#items.values()];
  }

  where(predicate: (item: T) => boolean): T[] {
    return this.all().filter(predicate);
  }
}
