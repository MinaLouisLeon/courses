// Validates a request's params, query and body with zod schemas, before the route runs.
// Valid data replaces the raw strings (numbers are numbers, defaults are filled in); invalid data → 400.
import type { RequestHandler } from "express";
import type { z } from "zod";

interface Schemas {
  params?: z.ZodType;
  query?: z.ZodType;
  body?: z.ZodType;
}

// Where validated values are kept. req.query is read-only in Express 5, so the clean query goes in res.locals.
export interface Valid<Q = unknown> {
  query: Q;
}

export function validate(schemas: Schemas): RequestHandler {
  return (req, res, next) => {
    // parse() throws a ZodError; the error handler turns it into 400 with one message per field
    if (schemas.params) req.params = schemas.params.parse(req.params) as typeof req.params;
    if (schemas.query) res.locals.query = schemas.query.parse(req.query);
    if (schemas.body) req.body = schemas.body.parse(req.body);
    next();
  };
}
