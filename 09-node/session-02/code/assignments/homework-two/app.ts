// Homework two: reviews for ShopLite's products. Make the tests pass:  npm run task assignments/homework-two
//
//   GET  /api/products/:id/reviews?sort=newest|stars&limit=1..50   (defaults: newest, 20)
//   POST /api/products/:id/reviews   { name, stars (1–5, whole), text (10–500 characters) } → 201 + Location
//   GET  /api/products/:id/rating    { productId, average (one decimal, or null), count }
//   A product that doesn't exist → 404 'There\'s no product with the id "<id>".' on all three
//
// Use what Session 2 taught: a Router with mergeParams (or router.param) mounted at /api/products/:id,
// zod schemas for the query and the body, and the errors middleware from src/ for every error response.
import express from "express";
import products from "../../data/products.json" with { type: "json" };
import { errorHandler, notFound } from "../../src/middleware/errors.ts";
import { requestId } from "../../src/middleware/requestId.ts";

export interface Review {
  id: number;
  productId: string;
  name: string;
  stars: number;
  text: string;
  createdAt: string;
}

export function createApp() {
  // Two reviews to start with (a fresh copy for every app)
  const reviews: Review[] = [
    { id: 1, productId: "lamp", name: "Omar", stars: 4, text: "Bright enough for late study nights.", createdAt: "2026-11-02T10:00:00.000Z" },
    { id: 2, productId: "lamp", name: "Nour", stars: 5, text: "The warm setting is perfect in the evening.", createdAt: "2026-12-01T18:30:00.000Z" },
  ];
  const app = express();
  app.use(requestId);
  app.use(express.json());

  // TODO: the reviews router, mounted at /api/products/:id
  void reviews;
  void products;

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
