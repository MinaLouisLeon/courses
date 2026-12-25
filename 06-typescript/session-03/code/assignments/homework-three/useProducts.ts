// useProducts.ts: a custom hook that loads products (see README.md)
import { useCallback, useEffect, useState } from "react";
import type { ProductService, ProductsState } from "./types.ts";

export function useProducts(service: ProductService): { state: ProductsState; reload: () => void } {
  // TODO
}
