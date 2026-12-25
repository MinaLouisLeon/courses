// Given
export interface Product {
  readonly id: string;
  name: string;
  category: string;
  price: number;
  was: number | null;
  stock: number;
}

export interface ProductService {
  list: (signal?: AbortSignal) => Promise<Product[]>;
}

export type ProductsState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; products: Product[] };

export type Sort = "featured" | "price-asc" | "price-desc";
