// A pretend server with the same data as products.ts, but asynchronous, like a real API (Session 9 uses a real one).
import { PRODUCTS, type Product } from "./products.ts";

/** How long each "request" takes. The tests set it to 0. */
export const latency = { ms: 500 };
/** Set failures.next = true to make the next request fail (to try error handling). */
export const failures = { next: false };
/** How many requests each function received (the tests use these to check caching). */
export const stats = { products: 0, search: 0, reviews: 0 };

async function respond<T>(value: T): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, latency.ms));
  if (failures.next) {
    failures.next = false;
    throw new Error("Server unavailable");
  }
  return structuredClone(value); // a real server sends a copy, never the server's own objects
}

export async function getProducts(): Promise<Product[]> {
  stats.products++;
  return respond(PRODUCTS);
}

export async function searchProducts(query: string): Promise<Product[]> {
  stats.search++;
  const q = query.trim().toLowerCase();
  return respond(PRODUCTS.filter((p) => p.name.toLowerCase().includes(q)));
}

export interface Review {
  id: number;
  productId: string;
  author: string;
  rating: number; // 1 to 5
  text: string;
}
export type NewReview = Omit<Review, "id">;

const INITIAL_REVIEWS: Review[] = [
  { id: 1, productId: "lamp", author: "Nour", rating: 5, text: "Perfect light for late study nights." },
  { id: 2, productId: "lamp", author: "Karim", rating: 4, text: "Great, but the base is a little light." },
  { id: 3, productId: "keyboard", author: "Salma", rating: 5, text: "Quiet enough for the office." },
];
let reviews = structuredClone(INITIAL_REVIEWS);

export async function getReviews(productId: string): Promise<Review[]> {
  stats.reviews++;
  return respond(reviews.filter((r) => r.productId === productId));
}

export async function addReview(review: NewReview): Promise<Review> {
  const saved = { ...review, id: Math.max(0, ...reviews.map((r) => r.id)) + 1 };
  const result = await respond(saved);
  reviews.push(saved);
  return result;
}

/** Puts the data back as it started, and zeroes the counters (for tests). */
export function resetServer() {
  reviews = structuredClone(INITIAL_REVIEWS);
  failures.next = false;
  stats.products = 0;
  stats.search = 0;
  stats.reviews = 0;
}
