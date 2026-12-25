// A tiny web server with no dependencies: it answers with where it's running.
// Run it in a container (see README.md) and compare the hostname with your computer's.
import { createServer } from "node:http";
import { hostname, platform } from "node:os";

const port = Number(process.env.PORT ?? 3000);
const greeting = process.env.GREETING ?? "Hello from a container";

createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ greeting, hostname: hostname(), platform: platform(), node: process.version, path: req.url }));
}).listen(port, () => console.log(`Listening on port ${port}`));

// Containers are stopped with SIGTERM: exit promptly instead of waiting to be killed
process.on("SIGTERM", () => process.exit(0));
