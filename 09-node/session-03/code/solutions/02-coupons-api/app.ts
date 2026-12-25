// The app the tests use. You don't need to change this file: the work is in coupons.ts.
import express from "express";
import { requestId } from "../../src/middleware/requestId.ts";
import { errorHandler, notFound } from "../../src/middleware/errors.ts";
import { couponsRouter } from "./coupons.ts";

export function createApp() {
  const app = express();
  app.use(requestId);
  app.use(express.json());
  app.use("/api/coupons", couponsRouter());
  app.use(notFound);
  app.use(errorHandler); // already turns ValidationError → 400, CastError → 400, E11000 → 409
  return app;
}
