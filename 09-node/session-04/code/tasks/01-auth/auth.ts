// Task 01: ShopLite's authentication and authorization middleware. Make the tests pass:  npm run task tasks/01-auth
// (src/middleware/auth.ts is the finished version: try without looking!)
import type { Request, RequestHandler } from "express";
import { HttpError } from "../../src/middleware/errors.ts";
import type { Role } from "../../src/models/User.ts";
import type { Tokens } from "../../src/services/tokens.ts";
import type {} from "../../src/middleware/auth.ts"; // its declaration of req.user

/**
 * TODO 1: authenticate(tokens): read "Authorization: Bearer <token>".
 *   - no header → a guest: just next()
 *   - a valid token (tokens.verify) → req.user = the user, next()
 *   - anything else → set WWW-Authenticate: Bearer error="invalid_token", and next(new HttpError(401,
 *     "Your session has expired. Please sign in again."))
 */
export function authenticate(_tokens: Tokens): RequestHandler {
  return (_req, _res, next) => next();
}

/** TODO 2: requireAuth: guests → WWW-Authenticate: Bearer, and 401 "Please sign in." */
export const requireAuth: RequestHandler = (_req, _res, next) => next();

/** TODO 3: requireRole(...roles): 403 "You don't have permission to do that." unless req.user.role is one of them */
export const requireRole =
  (..._roles: Role[]): RequestHandler =>
  (_req, _res, next) =>
    next();

/**
 * TODO 4: requireOwnerOrRole(ownerOf, ...roles): pass when req.user.id === ownerOf(req) or the user has one of
 * the roles; otherwise the same 403.
 */
export const requireOwnerOrRole =
  (_ownerOf: (req: Request) => string, ..._roles: Role[]): RequestHandler =>
  (_req, _res, next) =>
    next();

void HttpError; // (remove once you use it)
