// Task 01, solution
import type { Request, RequestHandler } from "express";
import { HttpError } from "../../src/middleware/errors.ts";
import type { Role } from "../../src/models/User.ts";
import type { Tokens } from "../../src/services/tokens.ts";
import type {} from "../../src/middleware/auth.ts"; // its declaration of req.user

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

export const requireAuth: RequestHandler = (req, res, next) => {
  if (!req.user) {
    res.set("WWW-Authenticate", "Bearer");
    return next(new HttpError(401, "Please sign in."));
  }
  next();
};

const forbidden = () => new HttpError(403, "You don't have permission to do that.");

export const requireRole =
  (...roles: Role[]): RequestHandler =>
  (req, _res, next) =>
    req.user && roles.includes(req.user.role) ? next() : next(forbidden());

export const requireOwnerOrRole =
  (ownerOf: (req: Request) => string, ...roles: Role[]): RequestHandler =>
  (req, _res, next) =>
    req.user && (req.user.id === ownerOf(req) || roles.includes(req.user.role)) ? next() : next(forbidden());
