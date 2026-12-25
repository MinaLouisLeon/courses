// The ShopLite types for this task. Don't change this file.
export type OrderStatus = "pending" | "packed" | "shipped" | "delivered" | "cancelled";

export type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export type OrderLine = { productId: string; qty: number };

export type Order = {
  id: string;
  status: OrderStatus;
  lines: OrderLine[];
  coupon?: string;
};
