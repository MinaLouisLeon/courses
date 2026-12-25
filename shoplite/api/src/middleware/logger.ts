// A request logger, written by hand: one line per request, when the response has finished.
// (In production you'd use pino-http or morgan; this shows how they work.)
import type { RequestHandler } from "express";

export type LogLine = { id: string; method: string; url: string; status: number; ms: number };

/** A middleware factory: options in, middleware out. */
export function logger(write: (line: LogLine) => void = (l) => console.log(`${l.method} ${l.url} ${l.status} ${l.ms}ms [${l.id}]`)): RequestHandler {
  return (req, res, next) => {
    const start = performance.now();
    // "finish" fires after the last byte of the response is handed to the OS
    res.on("finish", () => {
      write({ id: req.id, method: req.method, url: req.originalUrl, status: res.statusCode, ms: Math.round(performance.now() - start) });
    });
    next();
  };
}
