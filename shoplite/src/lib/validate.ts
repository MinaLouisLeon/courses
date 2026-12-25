// Checking data from outside the program (milestone 4). products.json comes over the network and could be stale,
// edited by hand or damaged, so it's checked before the shop trusts its types.
import type { Product } from "./types.ts";

export class ValidationError extends Error {
  override name = "ValidationError";
}

export const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

const isStringRecord = (value: unknown): value is Record<string, string> =>
  isRecord(value) && Object.values(value).every((v) => typeof v === "string");

/** Throws a ValidationError explaining the first problem, or returns and narrows value to Product. */
export function assertProduct(value: unknown, position: number): asserts value is Product {
  const fail = (problem: string) => new ValidationError(`Product ${position}: ${problem}`);
  if (!isRecord(value)) throw fail("is not an object");
  if (typeof value.id !== "string" || !/^[a-z0-9-]+$/.test(value.id)) throw fail("needs an id of lowercase letters, digits and dashes");
  for (const key of ["name", "category", "short", "description"] as const) {
    if (typeof value[key] !== "string" || value[key] === "") throw fail(`needs a ${key}`);
  }
  if (typeof value.price !== "number" || !Number.isInteger(value.price) || value.price <= 0) throw fail("needs a price in whole pounds");
  if (value.was !== null && (typeof value.was !== "number" || value.was <= value.price)) throw fail("was must be null or more than the price");
  if (typeof value.stock !== "number" || !Number.isInteger(value.stock) || value.stock < 0) throw fail("stock must be a whole number");
  if (!isStringRecord(value.specs)) throw fail("specs must be an object of text values");
}

/** Keeps the valid products and reports the others, so one bad entry doesn't empty the shop. */
export function parseProducts(data: unknown): { products: Product[]; issues: string[] } {
  if (!Array.isArray(data)) return { products: [], issues: ["Expected a list of products"] };
  const products: Product[] = [];
  const issues: string[] = [];
  const seen = new Set<string>();
  data.forEach((item: unknown, i) => {
    try {
      assertProduct(item, i + 1);
      if (seen.has(item.id)) throw new ValidationError(`Product ${i + 1}: duplicate id "${item.id}"`);
      seen.add(item.id);
      products.push(item);
    } catch (error) {
      if (!(error instanceof ValidationError)) throw error;
      issues.push(error.message);
    }
  });
  return { products, issues };
}
