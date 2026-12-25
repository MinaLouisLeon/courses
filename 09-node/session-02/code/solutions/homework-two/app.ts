// Homework two, solution
import express, { Router } from "express";
import { z } from "zod";
import products from "../../data/products.json" with { type: "json" };
import { errorHandler, HttpError, notFound } from "../../src/middleware/errors.ts";
import { requestId } from "../../src/middleware/requestId.ts";
import { validate } from "../../src/middleware/validate.ts";

export interface Review {
  id: number;
  productId: string;
  name: string;
  stars: number;
  text: string;
  createdAt: string;
}

const listQuery = z.object({
  sort: z.enum(["newest", "stars"]).default("newest"),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});
const reviewInput = z.object({
  name: z.string().trim().min(1, "Enter your name").max(60),
  stars: z.number().int().min(1).max(5),
  text: z.string().trim().min(10, "Write at least 10 characters").max(500),
});

export function createApp() {
  const reviews: Review[] = [
    { id: 1, productId: "lamp", name: "Omar", stars: 4, text: "Bright enough for late study nights.", createdAt: "2026-11-02T10:00:00.000Z" },
    { id: 2, productId: "lamp", name: "Nour", stars: 5, text: "The warm setting is perfect in the evening.", createdAt: "2026-12-01T18:30:00.000Z" },
  ];
  let nextId = 3;

  // mergeParams: this router sees :id from the path it's mounted at
  const router = Router({ mergeParams: true });

  // Runs before every route below: the product must exist
  router.use((req, res, next) => {
    const { id } = req.params as { id: string };
    if (!products.some((p) => p.id === id)) throw new HttpError(404, `There's no product with the id "${id}".`);
    res.locals.productId = id;
    next();
  });

  router.get("/reviews", validate({ query: listQuery }), (_req, res) => {
    const { sort, limit } = res.locals.query as z.infer<typeof listQuery>;
    const mine = reviews.filter((r) => r.productId === res.locals.productId);
    const sorted = sort === "stars" ? mine.toSorted((a, b) => b.stars - a.stars) : mine.toSorted((a, b) => b.createdAt.localeCompare(a.createdAt));
    res.json(sorted.slice(0, limit));
  });

  router.post("/reviews", validate({ body: reviewInput }), (req, res) => {
    const review: Review = { id: nextId++, productId: res.locals.productId, ...req.body, createdAt: new Date().toISOString() };
    reviews.push(review);
    res.status(201).location(`/api/products/${review.productId}/reviews/${review.id}`).json(review);
  });

  router.get("/rating", (_req, res) => {
    const stars = reviews.filter((r) => r.productId === res.locals.productId).map((r) => r.stars);
    const average = stars.length ? Math.round((stars.reduce((a, b) => a + b, 0) / stars.length) * 10) / 10 : null;
    res.json({ productId: res.locals.productId, average, count: stars.length });
  });

  const app = express();
  app.use(requestId);
  app.use(express.json());
  app.use("/api/products/:id", router);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
