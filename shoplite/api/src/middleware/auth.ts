// Authentication (who are you?) and authorization (may you?), as middleware.
import type { RequestHandler } from "express";
import { HttpError } from "./errors.ts";
import type { Role } from "../models/User.ts";
import type { TokenUser, Tokens } from "../services/tokens.ts";

declare global {
  namespace Express {
    interface Request {
      user?: TokenUser;
    }
  }
}

/** Reads "Authorization: Bearer <token>". A valid token sets req.user; no token is fine (guests); a bad one is 401. */
export function authenticate(tokens: Tokens): RequestHandler {
  return async (req, res, next) => {
    const header = req.get("Authorization");
    if (!header) return next();
    const [scheme, token] = header.split(" ");
    const user = scheme === "Bearer" && token ? await tokens.verify(token) : null;
    if (!user) {
      res.set("WWW-Authenticate", 'Bearer error="invalid_token"');
      return next(new HttpError(401, "Your session has expired. Please sign in again."));
    }
    req.user = user;
    next();
  };
}

/** 401 unless signed in. */
export const requireAuth: RequestHandler = (req, res, next) => {
  if (!req.user) {
    res.set("WWW-Authenticate", "Bearer");
    return next(new HttpError(401, "Please sign in."));
  }
  next();
};

/** 403 unless the signed-in user has one of these roles (use after requireAuth). */
export const requireRole =
  (...roles: Role[]): RequestHandler =>
  (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) return next(new HttpError(403, "You don't have permission to do that."));
    next();
  };
