// Task 01, solution
import type { RequestHandler } from "express";

type Report = (method: string, url: string, status: number) => void;

export function requestTimer(report: Report): RequestHandler {
  return (req, res, next) => {
    const start = performance.now();
    // Headers must be set before they're written. writeHead is the last moment, so wrap it once for this response.
    const writeHead = res.writeHead;
    res.writeHead = function (this: typeof res, ...args: Parameters<typeof writeHead>) {
      res.setHeader("X-Response-Time", `${(performance.now() - start).toFixed(1)}ms`);
      return writeHead.apply(this, args);
    } as typeof writeHead;
    res.on("finish", () => report(req.method, req.originalUrl, res.statusCode));
    next();
  };
}

const hasBody = (headers: Record<string, string | string[] | undefined>) =>
  headers["transfer-encoding"] !== undefined || Number(headers["content-length"] ?? 0) > 0;

export const requireJson: RequestHandler = (req, res, next) => {
  if (hasBody(req.headers) && !req.is("application/json")) {
    res.status(415).json({ message: "Send JSON (Content-Type: application/json)." });
    return;
  }
  next();
};

export function maintenance({ on, retryAfter = 300 }: { on: boolean; retryAfter?: number }): RequestHandler {
  return (req, res, next) => {
    if (!on || (req.method === "GET" && req.path === "/api/health")) {
      next();
      return;
    }
    res.set("Retry-After", String(retryAfter));
    res.status(503).json({ message: "ShopLite is down for maintenance. Please try again soon." });
  };
}
