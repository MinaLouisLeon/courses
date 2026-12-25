// Task 02, solution
import type { ErrorRequestHandler, RequestHandler } from "express";
import { z } from "zod";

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

export const notFound: RequestHandler = (req, _res, next) => next(new HttpError(404, `Cannot ${req.method} ${req.path}`));

export function errorHandler({ production, log }: { production: boolean; log: (error: unknown) => void }): ErrorRequestHandler {
  return (error, _req, res, next) => {
    if (res.headersSent) return next(error);
    if (error instanceof HttpError) {
      res.status(error.status).json({ message: error.message, fields: error.fields });
      return;
    }
    if (error instanceof z.ZodError) {
      const fields: Record<string, string> = {};
      for (const issue of error.issues) fields[issue.path.join(".")] ??= issue.message;
      res.status(400).json({ message: "Please check the highlighted fields.", fields });
      return;
    }
    if (error?.type === "entity.parse.failed") {
      res.status(400).json({ message: "The request body isn't valid JSON.", fields: {} });
      return;
    }
    log(error);
    res.status(500).json({ message: production || !(error instanceof Error) ? "Something went wrong on our side." : error.message, fields: {} });
  };
}
