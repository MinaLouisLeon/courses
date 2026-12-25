// Step 2: the same module renamed to .ts, with the JSDoc types moved into the code.   node examples/07-migrating/cart.ts
import type { CartLine } from "../types.ts";

export function addOne(lines: readonly CartLine[], id: string): CartLine[] {
  const line = lines.find((l) => l.id === id);
  if (!line) return [...lines, { id, qty: 1 }];
  return lines.map((l) => (l.id === id ? { ...l, qty: Math.min(5, l.qty + 1) } : l));
}

export function count(lines: readonly CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.qty, 0);
}

console.log(count(addOne(addOne([], "lamp"), "lamp")));
