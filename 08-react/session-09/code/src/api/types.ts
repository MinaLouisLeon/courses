// The API's shapes, shared by the client, the mocks and the components.
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  was: number | null;
  stock: number;
  description: string;
}
export type ProductInput = Omit<Product, "id">;

export interface Order {
  id: string;
  customer: string;
  governorate: string;
  total: number;
  status: "new" | "shipped" | "delivered" | "cancelled";
  placedAt: string; // ISO date
}

export interface User {
  email: string;
  name: string;
  role: "admin";
}

export interface Session {
  token: string;
  user: User;
}
