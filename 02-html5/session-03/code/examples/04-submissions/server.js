// A tiny web server for the forms examples. No packages needed: just Node.js 20+.
//   node server.js        then open http://localhost:3000
//
// It serves the files in this folder, and receives form submissions:
//   POST /submit      a normal form post: replies with an HTML page listing what it received
//   POST /api/<any>   a fetch() post (FormData or JSON): replies with JSON
// It doesn't save anything. It just shows you what the browser sent.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".mp4": "video/mp4",
  ".webm": "video/webm", ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".vtt": "text/vtt; charset=utf-8", ".txt": "text/plain; charset=utf-8" };

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on("data", (c) => { size += c.length; if (size > 5e6) { reject(new Error("Too large")); req.destroy(); } else chunks.push(c); });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

// Turn the request body into a list of [name, value] pairs.
function parseFields(req, body) {
  const type = req.headers["content-type"] || "";
  if (type.startsWith("application/x-www-form-urlencoded")) return [...new URLSearchParams(body.toString())];
  if (type.startsWith("application/json")) return Object.entries(JSON.parse(body.toString() || "{}")).map(([k, v]) => [k, String(v)]);
  if (type.startsWith("multipart/form-data")) {
    const boundary = "--" + type.split("boundary=")[1];
    return body.toString("latin1").split(boundary).slice(1, -1).map((part) => {
      const [head, ...rest] = part.split("\r\n\r\n");
      const name = (head.match(/name="([^"]*)"/) || [])[1];
      const file = (head.match(/filename="([^"]*)"/) || [])[1];
      const value = rest.join("\r\n\r\n").replace(/\r\n$/, "");
      return [name, file !== undefined ? `[file] ${file || "(none)"} (${Buffer.byteLength(value, "latin1")} bytes)` : Buffer.from(value, "latin1").toString("utf8")];
    });
  }
  return [];
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (req.method === "POST") {
      const fields = parseFields(req, await readBody(req));
      console.log(`${req.method} ${url.pathname}`, fields);
      if (url.pathname.startsWith("/api/")) {
        res.writeHead(200, { "content-type": "application/json" });
        return res.end(JSON.stringify({ ok: true, received: Object.fromEntries(fields), at: new Date().toISOString() }));
      }
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      return res.end(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Form received</title></head><body>
        <h1>The server received this POST</h1><p>Content-Type: <code>${esc(req.headers["content-type"] || "")}</code></p>
        <table><thead><tr><th scope="col">Name</th><th scope="col">Value</th></tr></thead><tbody>
        ${fields.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
        <p><a href="javascript:history.back()">Back</a></p></body></html>`);
    }
    let file = path.join(ROOT, decodeURIComponent(url.pathname));
    if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end("Forbidden"); }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) { res.writeHead(404, { "content-type": "text/plain" }); return res.end("404 Not Found"); }
    res.writeHead(200, { "content-type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    res.writeHead(400, { "content-type": "text/plain" }); res.end(`Bad request: ${e.message}`);
  }
});

server.listen(PORT, () => console.log(`Forms server running: http://localhost:${PORT}`));
