// 01 · A web server with Node.js alone (no Express):  node examples/01-http-server.ts
// Then open http://localhost:3001 and http://localhost:3001/api/time
import { createServer } from "node:http";

const server = createServer((req, res) => {
  // Every request arrives here: we read the method and URL, and write the status, headers and body ourselves
  console.log(req.method, req.url);
  if (req.method === "GET" && req.url === "/api/time") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ now: new Date().toISOString() }));
    return;
  }
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Hello from Node.js</h1><p>Try <a href='/api/time'>/api/time</a></p>");
    return;
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Not found" }));
});

server.listen(3001, () => console.log("http://localhost:3001"));
