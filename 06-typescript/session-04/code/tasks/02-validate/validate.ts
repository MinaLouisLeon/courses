// Task 02: validate data from outside. Replace each TODO; no "as" casts on the data.
import { GOVERNORATES } from "./types.ts";
import type { CartLine, Governorate, Product } from "./types.ts";

export class ValidationError extends Error {
  override name = "ValidationError";
}

// 1. isGovernorate(value: unknown): value is Governorate (one of GOVERNORATES)
export function isGovernorate(value) {
  // TODO
}

// 2. assertProduct(value: unknown, position: number): asserts value is Product
//    Throw new ValidationError(`Product ${position}: <problem>`) when: not an object ("is not an object"),
//    id isn't a non-empty string ("needs an id"), name isn't a string ("needs a name"), price isn't a positive number
//    ("needs a positive price"), was isn't null or a number ("was must be a number or null"), stock isn't a whole
//    number of 0 or more ("stock must be a whole number")
export function assertProduct(value, position) {
  // TODO
}

// 3. parseProducts(data: unknown): { products: Product[]; issues: string[] }
//    Not an array → no products, issues ["Expected a list of products"]. Otherwise keep the valid products and put each
//    ValidationError's message in issues. Rethrow any other error.
export function parseProducts(data) {
  // TODO
}

// 4. parseCart(json: string | null): CartLine[]  never throws.
//    null, bad JSON or a non-array → []. Keep only items with a string id and a whole qty from 1 to 5.
export function parseCart(json) {
  // TODO
}
