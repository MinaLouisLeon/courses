// Gives every request an id (or keeps the one a proxy sent), and sends it back in X-Request-Id.
// Logs and error responses include it, so a customer's "it failed" can be found in the logs.
import { randomUUID } from "node:crypto";
import type { RequestHandler } from "express";

// Tell TypeScript that requests now have an id (declaration merging with Express's types)
declare global {
  namespace Express {
    interface Request {
      id: string;
    }
  }
}

const VALID = /^[\w-]{1,64}$/;

export const requestId: RequestHandler = (req, res, next) => {
  const incoming = req.get("X-Request-Id");
  req.id = incoming && VALID.test(incoming) ? incoming : randomUUID();
  res.set("X-Request-Id", req.id);
  next();
};
