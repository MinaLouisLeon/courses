// Errors, in one place: HttpError, zod, bad JSON (Session 2) and MongoDB's errors (Session 3).
import type { ErrorRequestHandler, RequestHandler } from "express";
import mongoose from "mongoose";
import { z } from "zod";
import type {} from "./requestId.ts"; // for its declaration of req.id

export class HttpError extends Error {
  status: number;
  fields: Record<string, string>;
  constructor(status: number, message: string, fields: Record<string, string> = {}) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.fields = fields;
  }
}

/**
 * One message per field. Keys are the LAST part of the path ("customer.fullName" → "fullName"), because that's
 * the name of the field in the shop's forms.
 */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.filter((p) => typeof p === "string").at(-1) ?? "request";
    fields[key] ??= issue.message;
  }
  return fields;
}

/** MongoDB's duplicate-key error (E11000), for example a second product with the same slug */
const isDuplicateKey = (error: unknown): error is { code: 11000; keyValue?: Record<string, unknown> } =>
  typeof error === "object" && error !== null && (error as { code?: number }).code === 11000;

/** Turns a database error into an HttpError the client understands, or null if it's a real failure. */
export function fromDatabase(error: unknown): HttpError | null {
  if (error instanceof mongoose.Error.ValidationError) {
    const fields = Object.fromEntries(Object.entries(error.errors).map(([path, e]) => [path, e.message]));
    return new HttpError(400, "Please check the highlighted fields.", fields);
  }
  if (error instanceof mongoose.Error.CastError) {
    return new HttpError(400, `"${String(error.value)}" isn't a valid ${error.path}.`, { [error.path]: "Invalid value" });
  }
  if (isDuplicateKey(error)) {
    const field = Object.keys(error.keyValue ?? {})[0] ?? "value";
    const shown = field === "slug" ? "id" : field; // the API calls the slug "id"
    return new HttpError(409, `That ${shown} is already used.`, { [shown]: "Already used" });
  }
  return null;
}

export const notFound: RequestHandler = (req, _res, next) => next(new HttpError(404, `Cannot ${req.method} ${req.path}`));

export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);
  const known = error instanceof HttpError ? error : fromDatabase(error);
  if (known) return void res.status(known.status).json({ message: known.message, fields: known.fields });
  if (error instanceof z.ZodError) {
    return void res.status(400).json({ message: "Please check the highlighted fields.", fields: fieldErrors(error) });
  }
  if (error?.type === "entity.parse.failed") return void res.status(400).json({ message: "The request body isn't valid JSON.", fields: {} });
  // The database is unreachable: 503 tells clients (and load balancers) to try again later
  if (error instanceof mongoose.Error.MongooseServerSelectionError || ["MongoNetworkError", "MongoNotConnectedError"].includes(error?.name)) {
    console.error(`[${req.id}] database unavailable:`, error.message);
    return void res.status(503).json({ message: "The shop is having trouble. Please try again in a moment.", fields: {}, requestId: req.id });
  }
  console.error(`[${req.id}]`, error);
  const show = process.env.NODE_ENV !== "production";
  res.status(500).json({ message: show ? error.message : "Something went wrong on our side.", fields: {}, requestId: req.id });
};
