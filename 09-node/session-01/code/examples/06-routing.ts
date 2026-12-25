// 06 · Basic routing:  node --watch examples/06-routing.ts   (requests to try: examples/requests.http)
import express from "express";

const app = express();
app.use(express.json()); // read JSON request bodies into req.body (more in Session 2)

let nextId = 3;
const notes = [
  { id: 1, text: "Order more USB-C hubs" },
  { id: 2, text: "Photograph the new lamp" },
];

// Method + path → handler. The first route that matches answers.
app.get("/api/notes", (_req, res) => res.json(notes));

// A route parameter: /api/notes/2 → req.params.id === "2" (always a string)
app.get("/api/notes/:id", (req, res) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return void res.status(404).json({ message: "No such note" });
  res.json(note);
});

// A query string: /api/search?q=lamp → req.query.q === "lamp"
app.get("/api/search", (req, res) => {
  const q = String(req.query.q ?? "").toLowerCase();
  res.json(notes.filter((n) => n.text.toLowerCase().includes(q)));
});

// POST creates: 201 Created, and where to find the new note
app.post("/api/notes", (req, res) => {
  const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
  if (!text) return void res.status(400).json({ message: "text is required" });
  const note = { id: nextId++, text };
  notes.push(note);
  res.status(201).location(`/api/notes/${note.id}`).json(note);
});

// One path, several methods: app.route()
app
  .route("/api/notes/:id/done")
  .put((req, res) => res.json({ id: Number(req.params.id), done: true }))
  .delete((_req, res) => res.sendStatus(204)); // 204 No Content: success, empty body

// Other response helpers
app.get("/old-notes", (_req, res) => res.redirect(301, "/api/notes"));
app.get("/api/download", (_req, res) => res.attachment("notes.json").json(notes));

// Express 5 path syntax: a named wildcard (*splat) and an optional part ({…}).
// /files/manuals/lamp.pdf → req.params.splat is ["manuals", "lamp.pdf"] (an array of segments)
app.get("/files/*splat", (req, res) => res.json({ path: req.params.splat }));
app.get("/api/products{/:category}", (req, res) => res.json({ category: req.params.category ?? "all" }));

// Nothing matched: a JSON 404 (put it last)
app.use((req, res) => res.status(404).json({ message: `Cannot ${req.method} ${req.path}` }));

app.listen(3006, () => console.log("http://localhost:3006/api/notes"));
