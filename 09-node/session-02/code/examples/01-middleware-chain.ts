// 01 · The middleware chain:  npm run example 01, then open http://localhost:3101/api/hello and /admin
// Every request passes through the middleware in the order it was added, until one sends a response.
import express, { type NextFunction, type Request, type Response } from "express";

const app = express();

// Application-level middleware: runs for every request
app.use((req, _res, next) => {
  console.log(`1. app.use: ${req.method} ${req.url}`);
  next(); // pass the request on. Without next() (or a response) the request hangs forever
});

// Path-level middleware: only for paths starting with /api
app.use("/api", (_req, res, next) => {
  console.log("2. app.use('/api')");
  res.set("X-Powered-By-ShopLite", "yes"); // middleware can change the response before the route runs
  next();
});

// Route-level middleware: an array of handlers for one route
const timeIt = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on("finish", () => console.log(`   ${req.url} took ${Date.now() - start} ms`));
  next();
};
app.get("/api/hello", timeIt, (_req, res) => {
  console.log("3. the route handler");
  res.json({ message: "Hello" });
});

// Middleware can end the chain early: a "gate"
const onlyLocal = (req: Request, res: Response, next: NextFunction) => {
  if (req.ip !== "::1" && req.ip !== "127.0.0.1" && req.ip !== "::ffff:127.0.0.1") {
    res.status(403).json({ message: "Only from this computer" });
    return; // stop here: no next()
  }
  next();
};
app.get("/admin", onlyLocal, (_req, res) => res.send("Welcome, admin"));

// next("route") skips the rest of this route's handlers and tries the next matching route
app.get("/api/maybe", (req, _res, next) => (req.query.skip ? next("route") : next()), (_req, res) => res.json({ from: "first" }));
app.get("/api/maybe", (_req, res) => res.json({ from: "second" }));

app.listen(3101, () => console.log("http://localhost:3101/api/hello"));
