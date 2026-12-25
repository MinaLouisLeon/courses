import type { Expect, Equal } from "../../expect.ts";
import { isProduct, parseProducts, createProductService } from "./api.ts";
import { useProducts } from "./useProducts.ts";
import type { Product, ProductService, ProductsState } from "./types.ts";

export type Checks = [
  Expect<Equal<typeof isProduct, (value: unknown) => value is Product>>,
  Expect<Equal<typeof parseProducts, (data: unknown) => Product[]>>,
  Expect<Equal<ReturnType<typeof createProductService>, ProductService>>,
  Expect<Equal<ReturnType<typeof useProducts>, { state: ProductsState; reload: () => void }>>,
];
