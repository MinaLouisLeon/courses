// Solution: Task 02
import { GOVERNORATES } from "./types.ts";
import type { CartLine, Governorate, Product } from "./types.ts";

export class ValidationError extends Error {
  override name = "ValidationError";
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

export function isGovernorate(value: unknown): value is Governorate {
  return typeof value === "string" && (GOVERNORATES as readonly string[]).includes(value);
}

export function assertProduct(value: unknown, position: number): asserts value is Product {
  const fail = (problem: string) => new ValidationError(`Product ${position}: ${problem}`);
  if (!isRecord(value)) throw fail("is not an object");
  if (typeof value.id !== "string" || value.id === "") throw fail("needs an id");
  if (typeof value.name !== "string") throw fail("needs a name");
  if (typeof value.price !== "number" || !(value.price > 0)) throw fail("needs a positive price");
  if (value.was !== null && typeof value.was !== "number") throw fail("was must be a number or null");
  if (typeof value.stock !== "number" || !Number.isInteger(value.stock) || value.stock < 0) throw fail("stock must be a whole number");
}

export function parseProducts(data: unknown): { products: Product[]; issues: string[] } {
  if (!Array.isArray(data)) return { products: [], issues: ["Expected a list of products"] };
  const products: Product[] = [];
  const issues: string[] = [];
  data.forEach((item: unknown, i) => {
    try {
      assertProduct(item, i + 1);
      products.push(item);
    } catch (error) {
      if (!(error instanceof ValidationError)) throw error;
      issues.push(error.message);
    }
  });
  return { products, issues };
}

const isCartLine = (value: unknown): value is CartLine =>
  isRecord(value) && typeof value.id === "string" && Number.isInteger(value.qty) && (value.qty as number) >= 1 && (value.qty as number) <= 5;

export function parseCart(json: string | null): CartLine[] {
  if (json === null) return [];
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return [];
  }
  return Array.isArray(data) ? data.filter(isCartLine) : [];
}
