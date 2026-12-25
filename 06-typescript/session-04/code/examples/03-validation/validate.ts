// Validating data from outside:  node examples/03-validation/validate.ts
import { readFileSync } from "node:fs";
import { ValidationError } from "../01-errors/errors.ts";
import { GOVERNORATES } from "../types.ts";
import type { Governorate, Product } from "../types.ts";

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

// A type guard returns a boolean: use it in if, filter, find
export function isGovernorate(value: unknown): value is Governorate {
  return typeof value === "string" && (GOVERNORATES as readonly string[]).includes(value);
}

// An assertion function throws instead: after the call, TypeScript knows the type
export function assertProduct(value: unknown, position: number): asserts value is Product {
  const where = `Product ${position}`;
  if (!isRecord(value)) throw new ValidationError(where, "is not an object");
  if (typeof value.id !== "string" || value.id === "") throw new ValidationError(where, "needs an id");
  if (typeof value.name !== "string") throw new ValidationError(where, "needs a name");
  if (typeof value.price !== "number" || value.price <= 0) throw new ValidationError(where, "needs a positive price");
  if (value.was !== null && typeof value.was !== "number") throw new ValidationError(where, "was must be a number or null");
  if (!Number.isInteger(value.stock)) throw new ValidationError(where, "stock must be a whole number");
}

// Keep the good items, report the bad ones (a shop page shouldn't go blank because of one bad product)
export function parseProducts(data: unknown): { products: Product[]; issues: string[] } {
  if (!Array.isArray(data)) return { products: [], issues: ["Expected a list of products"] };
  const products: Product[] = [];
  const issues: string[] = [];
  data.forEach((item: unknown, i) => {
    try {
      assertProduct(item, i + 1);
      products.push(item);                 // item: Product here, thanks to the assertion
    } catch (error) {
      if (!(error instanceof ValidationError)) throw error;     // a real bug: don't hide it
      issues.push(`${error.field} ${error.message}`);
    }
  });
  return { products, issues };
}

if (import.meta.main) {
  const data: unknown = JSON.parse(readFileSync(new URL("./products.json", import.meta.url), "utf8"));
  const { products, issues } = parseProducts(data);
  console.log(`${products.length} products loaded:`, products.map((p) => p.id).join(", "));
  console.log("Issues:", issues);
  console.log("isGovernorate('Giza'):", isGovernorate("Giza"), "| isGovernorate('Paris'):", isGovernorate("Paris"));
}
