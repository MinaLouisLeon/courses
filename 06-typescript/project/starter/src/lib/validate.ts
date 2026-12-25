// Checking data/products.json before the shop trusts it. tests/validate.test.ts describes the exact behaviour.
import type { Product } from "./types.ts";

export class ValidationError extends Error {
  override name = "ValidationError";
}

export const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

/**
 * Throws new ValidationError(`Product ${position}: <problem>`) for the first problem, or returns (and narrows value):
 * - not an object → "is not an object"
 * - id isn't lowercase letters, digits and dashes → "needs an id of lowercase letters, digits and dashes"
 * - name, category, short or description missing or empty → "needs a name" (and so on)
 * - price isn't a positive whole number → "needs a price in whole pounds"
 * - was isn't null or a number above the price → "was must be null or more than the price"
 * - stock isn't a whole number of 0 or more → "stock must be a whole number"
 * - specs isn't an object whose values are all strings → "specs must be an object of text values"
 */
export function assertProduct(value: unknown, position: number): asserts value is Product {
  // TODO
  throw new ValidationError(`Product ${position}: not checked yet (${typeof value})`);
}

/**
 * Keeps the valid products and reports the others in issues (the ValidationError messages). A repeated id is an issue:
 * `Product 3: duplicate id "lamp"`. Anything that isn't an array → no products, issues ["Expected a list of products"].
 * Rethrow errors that aren't ValidationErrors.
 */
export function parseProducts(data: unknown): { products: Product[]; issues: string[] } {
  // TODO
  return { products: [], issues: [String(Array.isArray(data))] };
}
