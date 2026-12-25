// A simple guard for the routes that change the catalogue: the X-Api-Key header must match ADMIN_API_KEY.
// Session 4 replaces it with signed-in staff accounts (JWT).
import { timingSafeEqual } from "node:crypto";
import type { RequestHandler } from "express";
import { HttpError } from "./errors.ts";

const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export function requireApiKey(key = process.env.ADMIN_API_KEY ?? "dev-admin-key"): RequestHandler {
  return (req, _res, next) => {
    const sent = req.get("X-Api-Key");
    if (!sent || !same(sent, key)) {
      next(new HttpError(401, "Send a valid X-Api-Key header to change products."));
      return;
    }
    next();
  };
}
