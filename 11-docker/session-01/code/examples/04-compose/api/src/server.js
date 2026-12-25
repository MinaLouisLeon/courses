// Counts visits in MongoDB. Its settings come from the environment, which Compose fills in.
import { createServer } from "node:http";
import { MongoClient } from "mongodb";

const port = Number(process.env.PORT ?? 3000);
const client = new MongoClient(process.env.MONGODB_URI ?? "mongodb://localhost:27017/visits");
await client.connect();
const visits = client.db().collection("visits");

const server = createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  try {
    if (req.url === "/health") {
      await client.db().command({ ping: 1 });
      return res.end(JSON.stringify({ status: "ok", db: "up" }));
    }
    if (req.url === "/") {
      const { count } = await visits.findOneAndUpdate(
        { _id: "home" },
        { $inc: { count: 1 } },
        { upsert: true, returnDocument: "after" },
      );
      return res.end(JSON.stringify({ visits: count, servedBy: process.env.HOSTNAME }));
    }
    res.statusCode = 404;
    res.end(JSON.stringify({ message: "Not found" }));
  } catch (error) {
    res.statusCode = 503;
    res.end(JSON.stringify({ message: "Database unavailable", detail: String(error) }));
  }
});
server.listen(port, () => console.log(`Visits API on port ${port}`));

process.on("SIGTERM", () => server.close(async () => (await client.close(), process.exit(0))));
