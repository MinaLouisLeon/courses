import type { Expect, Equal } from "../../expect.ts";
import { GOVERNORATES, cartLines } from "./models.ts";
import type { Product, Governorate, Category, CartLine } from "./models.ts";
import productsJson from "./products.json" with { type: "json" };

export type Checks = [
  Expect<Equal<Governorate, (typeof GOVERNORATES)[number]>>,
  Expect<Equal<Category, "Keyboards and mice" | "Accessories" | "Audio" | "Bags">>,
  Expect<Equal<ReturnType<typeof cartLines>, { id: string; name: string; qty: number; total: number }[]>>,
];

// The real catalogue must fit the Product type. Two fields are left out of this check because importing JSON loosens
// their types: category becomes a plain string, and each product's specs gets the other products' keys as optional.
type JsonProduct = Omit<Product, "category" | "specs"> & { category: string };
export const catalogueFits: JsonProduct[] = productsJson;

const g: Governorate = "Gharbia";
// @ts-expect-error Tanta is a city, not a governorate
const city: Governorate = "Tanta";
// @ts-expect-error a product needs every field
const incomplete: Product = { id: "x", name: "X", price: 1 };
const line: CartLine = { id: "mouse", qty: 1 };
// @ts-expect-error ids are read-only
line.id = "lamp";
export { g, city, incomplete };
