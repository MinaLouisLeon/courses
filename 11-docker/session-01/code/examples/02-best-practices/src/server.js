// A small notes API, used to compare a careless Dockerfile with a careful one.
import express from "express";

const app = express();
app.use(express.json());
const notes = [{ id: 1, text: "Containers are processes" }];

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.get("/notes", (_req, res) => res.json(notes));
app.post("/notes", (req, res) => {
  const note = { id: notes.length + 1, text: String(req.body?.text ?? "") };
  notes.push(note);
  res.status(201).json(note);
});

const port = Number(process.env.PORT ?? 3000);
const server = app.listen(port, () => console.log(`Notes API on port ${port} (user ${process.getuid?.()})`));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
