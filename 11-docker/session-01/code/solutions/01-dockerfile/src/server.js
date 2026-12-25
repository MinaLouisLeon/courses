// The quotes API. Don't change this file: write the Dockerfile (and .dockerignore) around it.
import express from "express";

const quotes = [
  "Simplicity is prerequisite for reliability. (Edsger Dijkstra)",
  "Make it work, make it right, make it fast. (Kent Beck)",
  "Programs must be written for people to read. (Harold Abelson)",
];

const app = express();
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.get("/quote", (_req, res) => res.json({ quote: quotes[Math.floor(Math.random() * quotes.length)] }));

const port = Number(process.env.PORT ?? 3000);
const server = app.listen(port, () => console.log(`Quotes API on port ${port}`));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
