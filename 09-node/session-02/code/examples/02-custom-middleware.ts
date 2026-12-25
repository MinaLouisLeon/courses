// 02 · Writing your own middleware:  npm run example 02
// A middleware is (req, res, next) => …  A middleware FACTORY takes options and returns one.
import express, { type RequestHandler } from "express";
import { randomUUID } from "node:crypto";

// 1. Add something to the request: an id for logs and error reports
const requestId: RequestHandler = (req, res, next) => {
  res.locals.requestId = req.get("X-Request-Id") ?? randomUUID(); // res.locals: data for this request only
  res.set("X-Request-Id", res.locals.requestId);
  next();
};

// 2. Do something after the response: a log line with the status and the time it took
const logger: RequestHandler = (req, res, next) => {
  const start = performance.now();
  res.on("finish", () => console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} in ${(performance.now() - start).toFixed(1)} ms`));
  next();
};

// 3. A factory: a tiny rate limiter, configured per route
function rateLimit({ max, windowMs }: { max: number; windowMs: number }): RequestHandler {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip ?? "unknown";
    const entry = hits.get(key);
    if (!entry || entry.resetAt < now) hits.set(key, { count: 1, resetAt: now + windowMs });
    else entry.count += 1;
    const { count, resetAt } = hits.get(key)!;
    res.set("RateLimit-Remaining", String(Math.max(0, max - count)));
    if (count > max) {
      res.set("Retry-After", String(Math.ceil((resetAt - now) / 1000)));
      res.status(429).json({ message: "Too many requests. Try again in a minute." });
      return;
    }
    next();
  };
}

// 4. A guard: only JSON bodies on this route
const requireJson: RequestHandler = (req, res, next) => {
  if (!req.is("application/json")) {
    res.status(415).json({ message: "Send JSON (Content-Type: application/json)" });
    return;
  }
  next();
};

const app = express();
app.use(requestId, logger); // several at once
app.use(express.json());

app.post("/api/newsletter", rateLimit({ max: 3, windowMs: 60_000 }), requireJson, (req, res) => {
  res.status(201).json({ subscribed: req.body.email, requestId: res.locals.requestId });
});
app.get("/api/hello", (_req, res) => res.json({ message: "Hello", requestId: res.locals.requestId }));

app.listen(3102, () => console.log("POST http://localhost:3102/api/newsletter four times (see requests.http)"));
