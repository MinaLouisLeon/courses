// Task 02: the coupons API on MongoDB. Make the tests pass:  npm run task tasks/02-coupons-api
//
//   GET    /api/coupons                         staff only (requireApiKey): every coupon, sorted by code
//   GET    /api/coupons/:code/check?subtotal=N  anyone: { code, discount }, or 404 "This coupon doesn't exist or has
//                                              expired." (subtotal: a whole number, 0 or more, else 400)
//   POST   /api/coupons                         staff: create → 201 + Location /api/coupons/<CODE>
//   PATCH  /api/coupons/:code                   staff: change fields → the coupon, or 404. Load, set, save(): the
//                                              "value" validator needs the whole document (kind)
//   DELETE /api/coupons/:code                   staff: 204, or 404
//
// Throw HttpError for 404s; let the model's errors reach errorHandler (it already maps them to 400 and 409).
import { Router } from "express";
import { z } from "zod";
import { HttpError } from "../../src/middleware/errors.ts";
import { requireApiKey } from "../../src/middleware/apiKey.ts";
import { validate } from "../../src/middleware/validate.ts";
import { Coupon } from "./Coupon.ts";

export function couponsRouter() {
  const router = Router();
  const staff = requireApiKey();

  // TODO: the five routes

  void [z, HttpError, staff, validate, Coupon]; // (remove once you use them)
  return router;
}
