// The notes API used by tasks 02 and 03. Settings: MONGODB_URI (required) and PORT (default 3000).
import { createServer } from "node:http";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is not set");
  process.exit(1);
}
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
await client.connect();
const notes = client.db().collection("notes");
console.log(`Connected to ${uri.replace(/\/\/.*@/, "//***@")}`);

const send = (res, status, body) => {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
};

const server = createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/api/health") {
      await client.db().command({ ping: 1 });
      return send(res, 200, { status: "ok", db: "up" });
    }
    if (req.method === "GET" && req.url === "/api/notes") {
      const list = await notes.find({}, { projection: { _id: 0 } }).sort({ createdAt: 1 }).toArray();
      return send(res, 200, list);
    }
    if (req.method === "POST" && req.url === "/api/notes") {
      let body = "";
      for await (const chunk of req) body += chunk;
      const text = String(JSON.parse(body || "{}").text ?? "").trim();
      if (!text) return send(res, 400, { message: "Write something", fields: { text: "Required" } });
      const note = { text, createdAt: new Date().toISOString() };
      await notes.insertOne({ ...note });
      return send(res, 201, note);
    }
    send(res, 404, { message: "Not found" });
  } catch (error) {
    send(res, 503, { message: "Database unavailable", detail: String(error) });
  }
});
server.listen(Number(process.env.PORT ?? 3000), () => console.log(`Notes API on port ${process.env.PORT ?? 3000}`));
process.on("SIGTERM", () => server.close(async () => (await client.close(), process.exit(0))));
