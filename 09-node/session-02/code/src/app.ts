// ShopLite's API, session 2: middleware, routers, validation and error handling.
// Middleware runs in the order it's added, so the order of these lines matters.
import express from "express";
import helmet from "helmet";
import cors from "cors";
import { requestId } from "./middleware/requestId.ts";
import { logger, type LogLine } from "./middleware/logger.ts";
import { errorHandler, notFound } from "./middleware/errors.ts";
import { productsRouter } from "./routes/products.ts";
import { createStore } from "./store.ts";
import type { Product } from "./products.ts";

interface Options {
  /** Where log lines go. Tests pass a function that collects them; the default prints them. */
  log?: (line: LogLine) => void;
  /** Sites allowed to call the API from a browser (CORS) */
  origins?: string[];
}

export function createApp(products: readonly Product[], options: Options = {}) {
  const app = express();
  const store = createStore(products);

  // 1. Every request: an id, a log line, security headers, CORS, JSON bodies up to 100 kB
  app.use(requestId);
  app.use(logger(options.log));
  app.use(helmet());
  app.use(cors({ origin: options.origins ?? ["http://localhost:5173"], exposedHeaders: ["X-Total-Count", "X-Request-Id"] }));
  app.use(express.json({ limit: "100kb" }));

  // 2. Product photos and a small home page, straight from the public/ folder
  app.use(express.static("public", { maxAge: "1h" }));

  // 3. The API
  app.get("/api/health", (_req, res) => res.json({ status: "ok", uptime: Math.round(process.uptime()) }));
  app.use("/api/products", productsRouter(store));
  app.get("/api/categories", (_req, res) => res.json(store.categories()));

  // 4. Last: nothing matched → 404; anything threw → the error handler
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
