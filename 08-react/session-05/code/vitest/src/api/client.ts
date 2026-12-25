// The API client: every component talks to the server through these functions.
// Tests either mock this module (unit tests) or intercept the HTTP requests with MSW (integration tests).
import type { Product } from "../data/products.ts";
import { ApiError } from "./errors.ts";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(new URL(path, window.location.origin), init);
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(response.status, body?.message ?? `Request failed (${response.status})`);
  return body as T;
}

export const fetchProducts = () => request<Product[]>("/api/products");

export const checkCoupon = (code: string) =>
  request<{ code: string; percent: number }>(`/api/coupons/${encodeURIComponent(code)}`);

export interface NewOrder {
  name: string;
  phone: string;
  city: string;
  items: { id: string; qty: number }[];
}

export const placeOrder = (order: NewOrder) =>
  request<{ orderId: string }>("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
  });
