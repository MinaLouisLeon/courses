// The rules for a product. The form checks them first for quick feedback; the server checks them again.
import type { ProductInput } from "../../api/types.ts";

export function validateProduct(input: Partial<ProductInput>): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.name || input.name.trim().length < 3) errors.name = "Enter a name of at least 3 characters.";
  if (!input.category) errors.category = "Choose a category.";
  if (!Number.isInteger(input.price) || (input.price ?? 0) <= 0) errors.price = "Enter a price in whole pounds, above 0.";
  if (!Number.isInteger(input.stock) || (input.stock ?? -1) < 0) errors.stock = "Enter a stock of 0 or more.";
  return errors;
}

