// Graceful shutdown: when the platform stops or redeploys your app it sends SIGTERM. Stop taking new connections,
// let requests in flight finish, close the database, then exit. Without it, a deploy cuts customers off mid-order.
import express from "express";
import type { AddressInfo } from "node:net";

const app = express();
app.get("/slow", async (_req, res) => {
  await new Promise((r) => setTimeout(r, 1500)); // e.g. placing an order
  res.json({ done: true });
});
const server = app.listen(0);
const url = `http://localhost:${(server.address() as AddressInfo).port}/slow`;

function shutdown(signal: string) {
  console.log(`${signal}: no new connections; waiting for requests in flight…`);
  server.close(() => {
    console.log("All requests finished. (Here: await mongoose.disconnect())  Bye.");
    process.exit(0);
  });
  server.closeIdleConnections(); // keep-alive connections with nothing to do
  setTimeout(() => { console.log("Took too long: exiting anyway"); process.exit(1); }, 10_000).unref();
}
process.once("SIGTERM", () => shutdown("SIGTERM"));
process.once("SIGINT", () => shutdown("SIGINT"));

const inFlight = fetch(url).then((r) => r.json()).then((body) => console.log("The request in flight still got its answer:", body));
setTimeout(() => process.kill(process.pid, "SIGTERM"), 300); // simulate the platform's signal mid-request
await inFlight;
