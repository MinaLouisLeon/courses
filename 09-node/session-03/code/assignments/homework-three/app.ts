// The app the tests use. You don't need to change this file: the work is in Order.ts and orders.ts.
import express from "express";
import { requestId } from "../../src/middleware/requestId.ts";
import { errorHandler, notFound } from "../../src/middleware/errors.ts";
import { ordersRouter } from "./orders.ts";

export function createApp() {
  const app = express();
  app.use(requestId);
  app.use(express.json());
  app.use("/api/orders", ordersRouter());
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
