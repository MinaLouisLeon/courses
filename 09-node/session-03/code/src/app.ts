// ShopLite's API, session 3: the same middleware as Session 2, with MongoDB behind the routes.
import express from "express";
import helmet from "helmet";
import cors from "cors";
import mongoose from "mongoose";
import { requestId } from "./middleware/requestId.ts";
import { logger, type LogLine } from "./middleware/logger.ts";
import { errorHandler, notFound } from "./middleware/errors.ts";
import { categories, productsRouter } from "./routes/products.ts";

export function createApp(options: { log?: (line: LogLine) => void; origins?: string[] } = {}) {
  const app = express();
  app.use(requestId);
  app.use(logger(options.log));
  app.use(helmet());
  app.use(cors({ origin: options.origins ?? ["http://localhost:5173"], exposedHeaders: ["X-Total-Count", "X-Request-Id"] }));
  app.use(express.json({ limit: "100kb" }));

  // Health now includes the database: 1 = connected (mongoose.connection.readyState)
  app.get("/api/health", (_req, res) => {
    const db = mongoose.connection.readyState === 1 ? "up" : "down";
    res.status(db === "up" ? 200 : 503).json({ status: db === "up" ? "ok" : "degraded", db });
  });
  app.use("/api/products", productsRouter());
  app.get("/api/categories", async (_req, res) => res.json(await categories()));

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
