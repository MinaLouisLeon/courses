// The ShopLite product model, shared by every component
export type Product = {
  id: string;
  name: string;
  price: number;
  was: number | null;
  stock: number;
};
