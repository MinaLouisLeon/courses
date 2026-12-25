// The catalogue, read from data/products.json once when the server starts.
// Session 3 moves it into MongoDB; the routes won't need to change much.
import { readFile } from "node:fs/promises";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  was: number | null;
  stock: number;
  short: string;
  description: string;
  specs: Record<string, string>;
}

// A URL relative to this file (import.meta.url), so it works from any working directory
const file = new URL("../data/products.json", import.meta.url);

export async function loadProducts(): Promise<Product[]> {
  return JSON.parse(await readFile(file, "utf8")) as Product[];
}
