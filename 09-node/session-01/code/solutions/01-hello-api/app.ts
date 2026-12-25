// Task 01, solution
import express from "express";

export const app = express();

const greet = (name: string, lang: unknown) => ({ message: lang === "ar" ? `أهلاً، ${name}!` : `Hello, ${name}!` });

app.get("/api/hello", (req, res) => {
  res.json(greet("ShopLite", req.query.lang));
});

app.get("/api/hello/:name", (req, res) => {
  res.json(greet(req.params.name, req.query.lang)); // %20 is already decoded: "omar fathy"
});

app.get("/api/time", (_req, res) => {
  res.json({ now: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).json({ message: `Cannot ${req.method} ${req.path}` });
});
