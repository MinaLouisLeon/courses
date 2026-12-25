// ShopLite's REST API: built from a config, so tests and the server can each make their own.
import { readFileSync } from "node:fs";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { parse } from "yaml";
import { isConnected } from "./db.ts";
import type { Config } from "./config.ts";
import { requestId } from "./middleware/requestId.ts";
import { logger, type LogLine } from "./middleware/logger.ts";
import { authenticate } from "./middleware/auth.ts";
import { errorHandler, notFound } from "./middleware/errors.ts";
import { authRouter } from "./routes/auth.ts";
import { categories, productsRouter } from "./routes/products.ts";
import { ordersRouter } from "./routes/orders.ts";
import { messagesRouter } from "./routes/messages.ts";
import { reviewsRouter } from "./routes/reviews.ts";
import { couponsRouter } from "./routes/coupons.ts";
import { createTokens } from "./services/tokens.ts";

const openapi = parse(readFileSync(new URL("./docs/openapi.yaml", import.meta.url), "utf8"));

export function createApp(config: Config, options: { log?: (line: LogLine) => void; authLimit?: number; couponLimit?: number } = {}) {
  const app = express();
  const tokens = createTokens({ secret: config.JWT_SECRET, expiresIn: config.JWT_EXPIRES_IN });

  // Behind a proxy (Render, Railway, nginx), trust its X-Forwarded-For so req.ip and the rate limiter see real clients
  app.set("trust proxy", config.TRUST_PROXY);

  app.use(requestId);
  app.use(logger(options.log));
  app.use(helmet());
  app.use(cors({ origin: config.CORS_ORIGINS, exposedHeaders: ["X-Total-Count", "X-Request-Id", "Location"] }));
  app.use(express.json({ limit: "100kb" }));

  app.get("/api/health", (_req, res) => {
    const up = isConnected();
    res.status(up ? 200 : 503).json({ status: up ? "ok" : "degraded", db: up ? "up" : "down" });
  });
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openapi, { customSiteTitle: "ShopLite API" }));
  app.get("/api/openapi.json", (_req, res) => res.json(openapi));

  // Every API route below knows who's asking (req.user), if anyone
  app.use("/api", authenticate(tokens));
  app.use("/api/auth", authRouter(tokens, { limit: options.authLimit }));
  app.use("/api/products/:id/reviews", reviewsRouter());
  app.use("/api/products", productsRouter());
  app.get("/api/categories", async (_req, res) => res.json(await categories()));
  app.use("/api/orders", ordersRouter());
  app.use("/api/messages", messagesRouter());
  app.use("/api/coupons", couponsRouter({ lookupLimit: options.couponLimit }));

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
