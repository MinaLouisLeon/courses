// Throwing or returning a Result:  node examples/02-result-or-throw/result.ts
import { ValidationError } from "../01-errors/errors.ts";

export type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };

// A. Throw: the caller may forget the try/catch; the type doesn't say this can fail
export function parseQtyOrThrow(text: string): number {
  const qty = Number(text);
  if (!Number.isInteger(qty) || qty < 1 || qty > 5) throw new ValidationError("qty", "Choose a quantity from 1 to 5");
  return qty;
}

// B. Return a Result: failure is part of the type, and the caller must check ok before using value
export function parseQty(text: string): Result<number> {
  const qty = Number(text);
  if (!Number.isInteger(qty) || qty < 1 || qty > 5) return { ok: false, error: "Choose a quantity from 1 to 5" };
  return { ok: true, value: qty };
}

// Turn a throwing function into a Result (useful at the edge of code you don't control)
export function attempt<T>(fn: () => T): Result<T, Error> {
  try {
    return { ok: true, value: fn() };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error : new Error(String(error)) };
  }
}

if (import.meta.main) {
  for (const input of ["2", "9"]) {
    const result = parseQty(input);
    console.log(input, "→", result.ok ? `qty ${result.value}` : `error: ${result.error}`);
  }
  const parsed = attempt(() => JSON.parse("{bad") as unknown);
  console.log("JSON.parse →", parsed.ok ? parsed.value : `${parsed.error.name}: ${parsed.error.message}`);
}
