// Two ways to silence a type error, and why one is better.  tsc -p examples
import type { Product } from "../types.ts";

const lamp: Product = { id: "lamp", name: "Arc LED desk lamp", price: 650, was: 750, stock: 8 };

// @ts-expect-error -- proves that a wrong price type is rejected; tsc fails if this line ever stops being an error
lamp.price = "650";

// @ts-ignore hides an error silently, and keeps hiding it after the cause is fixed. The lint rule
// typescript/ban-ts-comment reports it (this file is left out of npm run lint so it can show the bad example).
// The next line has no error at all, so the comment is pointless: a classic leftover.
// @ts-ignore
lamp.stock = 7;

export { lamp };
