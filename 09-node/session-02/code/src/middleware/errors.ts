// Errors, in one place. Routes throw (or reject); these two handlers, added last, turn every error into JSON.
import type { ErrorRequestHandler, RequestHandler } from "express";
import { z } from "zod";

/** An error with an HTTP status, for problems the client can fix (404, 400, 409…). */
export class HttpError extends Error {
  status: number;
  fields: Record<string, string>;

  // No parameter properties (constructor(public status…)): Node.js's type stripping can't erase them
  constructor(status: number, message: string, fields: Record<string, string> = {}) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.fields = fields;
  }
}

/** Turns zod's issues into one message per field: { "price": "Expected number, received string" } */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "request";
    fields[key] ??= issue.message;
  }
  return fields;
}

/** No route matched: a JSON 404. Add it after every route. */
export const notFound: RequestHandler = (req, _res, next) => {
  next(new HttpError(404, `Cannot ${req.method} ${req.path}`));
};

/** The error handler: four parameters, added last. Express 5 sends rejected promises here too. */
export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  if (res.headersSent) {
    // Too late to send an error: let Express close the connection
    _next(error);
    return;
  }
  if (error instanceof HttpError) {
    res.status(error.status).json({ message: error.message, fields: error.fields });
    return;
  }
  if (error instanceof z.ZodError) {
    res.status(400).json({ message: "Please check the highlighted fields.", fields: fieldErrors(error) });
    return;
  }
  // express.json() could not parse the body (bad JSON), or it was too large
  if (error?.type === "entity.parse.failed") {
    res.status(400).json({ message: "The request body isn't valid JSON.", fields: {} });
    return;
  }
  if (error?.type === "entity.too.large") {
    res.status(413).json({ message: "The request body is too large.", fields: {} });
    return;
  }
  // Anything else is a bug: log it with the request id, and don't show the details to the client in production
  console.error(`[${req.id}]`, error);
  const show = process.env.NODE_ENV !== "production";
  res.status(500).json({ message: show && error instanceof Error ? error.message : "Something went wrong on our side.", fields: {}, requestId: req.id });
};
