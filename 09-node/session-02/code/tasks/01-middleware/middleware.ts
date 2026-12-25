// Task 01: three middleware for ShopLite's API. Make the tests pass:  npm run task tasks/01-middleware
import type { RequestHandler } from "express";

type Report = (method: string, url: string, status: number) => void;

/**
 * TODO 1: requestTimer(report) returns a middleware that
 *   - sets the X-Response-Time header ("12.3ms") just before the response is sent
 *     (hint: you can't set headers after "finish": wrap res.writeHead, or use res.on("finish") only for the report)
 *   - calls report(method, originalUrl, statusCode) once the response has finished
 */
export function requestTimer(_report: Report): RequestHandler {
  return (_req, _res, next) => next();
}

/**
 * TODO 2: requireJson: requests WITH a body must be JSON (req.is("application/json")),
 * otherwise 415 { message: "Send JSON (Content-Type: application/json)." }. Requests without a body pass.
 * (hint: a request has a body when it has a Content-Length > 0 or Transfer-Encoding; see req.headers)
 */
export const requireJson: RequestHandler = (_req, _res, next) => next();

/**
 * TODO 3: maintenance({ on, retryAfter = 300 }): while on, every request except GET /api/health gets
 * 503 { message: "ShopLite is down for maintenance. Please try again soon." } and a Retry-After header (seconds).
 */
export function maintenance(_options: { on: boolean; retryAfter?: number }): RequestHandler {
  return (_req, _res, next) => next();
}
