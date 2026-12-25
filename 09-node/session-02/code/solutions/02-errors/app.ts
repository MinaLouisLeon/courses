// The app the tests use. You don't need to change this file: the work is in errors.ts.
import express from "express";
import { z } from "zod";
import { errorHandler, HttpError, notFound } from "./errors.ts";

export function createApp(options: Parameters<typeof errorHandler>[0]) {
  const app = express();
  app.use(express.json());

  app.get("/api/products/:id", (req, res) => {
    if (req.params.id !== "lamp") throw new HttpError(404, `There's no product with the id "${req.params.id}".`);
    res.json({ id: "lamp" });
  });
  app.post("/api/orders", async (req, res) => {
    const body = z.object({ productId: z.string().min(1), qty: z.number().int().min(1).max(5) }).parse(req.body);
    await new Promise((r) => setTimeout(r, 5)); // pretend to save it
    if (body.productId === "headphones") throw new HttpError(409, "Calm H5 headphones have just sold out.", { productId: "Sold out" });
    res.status(201).json(body);
  });
  app.get("/api/bug", async () => {
    const order = undefined as unknown as { total: number };
    return order.total; // a TypeError, thrown in an async handler
  });

  app.use(notFound);
  app.use(errorHandler(options));
  return app;
}
