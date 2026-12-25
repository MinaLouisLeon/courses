// 06 · Handling errors in Express 5:  npm run example 06, then try each route
import express, { type ErrorRequestHandler } from "express";
import { readFile } from "node:fs/promises";

class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const app = express();
app.use(express.json());

// 1. A synchronous throw: Express catches it and calls the error handler
app.get("/sync", () => {
  throw new HttpError(400, "Something about your request is wrong");
});

// 2. An async handler that rejects: Express 5 catches it too (Express 4 needed try/catch + next(err))
app.get("/async", async () => {
  await readFile("no-such-file.json"); // ENOENT
});

// 3. Passing an error to next() explicitly: for callbacks and event handlers
app.get("/callback", (_req, _res, next) => {
  setTimeout(() => next(new HttpError(503, "The payment service didn't answer")), 10);
});

// 4. A bug: reading a property of undefined → TypeError → 500
app.get("/bug", (req, res) => {
  const user = (req as { user?: { name: string } }).user;
  res.json({ name: user!.name });
});

// 5. A thrown error in a timer, outside any request: Express can't catch it. Don't do this.
app.get("/escape", (_req, res) => {
  setTimeout(() => {
    throw new Error("Nobody catches me: the process crashes");
  }, 10);
  res.json({ message: "Answered… and in 10 ms the server crashes" });
});

// The 404 handler: after all routes
app.use((req, _res, next) => next(new HttpError(404, `Cannot ${req.method} ${req.path}`)));

// The error handler: FOUR parameters (that's how Express recognises it), added last
const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const status = error instanceof HttpError ? error.status : 500;
  if (status === 500) console.error(error); // log the details for us…
  res.status(status).json({
    // …but never show a stack trace or internal message to clients in production
    message: status === 500 && process.env.NODE_ENV === "production" ? "Something went wrong" : error.message,
  });
};
app.use(errorHandler);

// Last resort for the whole process: log, then exit and let the platform restart it
process.on("uncaughtException", (error) => {
  console.error("Uncaught exception, shutting down:", error.message);
  process.exit(1);
});

app.listen(3106, () => console.log("Try /sync, /async, /callback, /bug, /nothing, then /escape on http://localhost:3106"));
