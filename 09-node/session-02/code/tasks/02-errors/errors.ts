// Task 02: ShopLite's error handling. Make the tests pass:  npm run task tasks/02-errors
// Every error becomes JSON: { message, fields }. Read app.ts to see what the routes throw.
import type { ErrorRequestHandler, RequestHandler } from "express";

// TODO 1: HttpError extends Error, with status and fields (default {}). No parameter properties!
export class HttpError extends Error {
  status = 500;
  fields: Record<string, string> = {};
  constructor(_status: number, message: string, _fields?: Record<string, string>) {
    super(message);
  }
}

// TODO 2: notFound: pass a 404 HttpError "Cannot <METHOD> <path>" to next()
export const notFound: RequestHandler = (_req, _res, next) => next();

// TODO 3: errorHandler({ production, log }) returns the error handler (four parameters):
//   HttpError            → its status, { message, fields }
//   z.ZodError           → 400 "Please check the highlighted fields.", fields: the first message per path ("qty")
//   bad JSON (error.type === "entity.parse.failed") → 400 "The request body isn't valid JSON."
//   anything else        → log(error), then 500 with the error's message, or in production
//                          "Something went wrong on our side."
export function errorHandler(_options: { production: boolean; log: (error: unknown) => void }): ErrorRequestHandler {
  return (_error, _req, res, _next) => {
    res.status(500).json({ message: "TODO", fields: {} });
  };
}
