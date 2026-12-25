// REST in one small resource: nouns in the URL, the verb in the method, the outcome in the status code.
//   GET /notes  GET /notes/:id  POST /notes (201 + Location)  PUT /notes/:id (replace)  PATCH /notes/:id (change)
//   DELETE /notes/:id (204)  …and 400, 404, 409, 415 when something is wrong.
import express from "express";
import type { AddressInfo } from "node:net";

interface Note { id: number; title: string; done: boolean }
const notes = new Map<number, Note>([[1, { id: 1, title: "Learn REST", done: false }]]);
let nextId = 2;

const app = express();
app.use(express.json());

app.get("/notes", (req, res) => {
  const done = req.query.done; // filtering is a query parameter, not a new URL like /getDoneNotes
  const list = [...notes.values()].filter((n) => done === undefined || String(n.done) === done);
  res.set("X-Total-Count", String(list.length)).json(list);
});

app.get("/notes/:id", (req, res) => {
  const note = notes.get(Number(req.params.id));
  if (!note) return void res.status(404).json({ message: "No such note." });
  res.json(note);
});

app.post("/notes", (req, res) => {
  if (!req.is("application/json")) return void res.status(415).json({ message: "Send JSON." });
  const title = req.body?.title;
  if (typeof title !== "string" || !title.trim()) return void res.status(400).json({ message: "Check the form.", fields: { title: "Required." } });
  if ([...notes.values()].some((n) => n.title === title)) return void res.status(409).json({ message: "That note already exists." });
  const note = { id: nextId++, title: title.trim(), done: false };
  notes.set(note.id, note);
  res.status(201).location(`/notes/${note.id}`).json(note); // 201 Created + where the new resource lives
});

app.patch("/notes/:id", (req, res) => {
  const note = notes.get(Number(req.params.id));
  if (!note) return void res.status(404).json({ message: "No such note." });
  if (typeof req.body?.done === "boolean") note.done = req.body.done;
  res.json(note);
});

app.delete("/notes/:id", (req, res) => {
  notes.delete(Number(req.params.id)); // idempotent: deleting twice leaves the same state
  res.sendStatus(204); // No Content
});

const server = app.listen(0, async () => {
  const base = `http://localhost:${(server.address() as AddressInfo).port}`;
  const call = async (method: string, path: string, body?: unknown) => {
    const res = await fetch(base + path, { method, headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
    const text = await res.text();
    const location = res.headers.get("location");
    console.log(`${method.padEnd(6)} ${path.padEnd(18)} → ${res.status}${location ? ` Location: ${location}` : ""} ${text}`);
  };
  await call("GET", "/notes");
  await call("POST", "/notes", { title: "Write tests" });
  await call("POST", "/notes", { title: "Write tests" });
  await call("POST", "/notes", {});
  await call("PATCH", "/notes/2", { done: true });
  await call("GET", "/notes?done=true");
  await call("DELETE", "/notes/2");
  await call("DELETE", "/notes/2");
  await call("GET", "/notes/2");
  server.close();
});
