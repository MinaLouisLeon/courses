// ShopLite training server. No packages needed: just Node.js 20+.
//   npm start   (or: node server.js)   then open http://localhost:3000
//
// Serves the site, and receives every form (POST). It prints what it received, then redirects to
// thank-you.html: the "POST, then redirect" pattern real sites use so a refresh doesn't send the form twice.
// Nothing is saved: a real database arrives in the Node.js course.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".webp": "image/webp", ".mp4": "video/mp4", ".webm": "video/webm", ".vtt": "text/vtt; charset=utf-8" };

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on("data", (c) => { size += c.length; if (size > 10e6) { reject(new Error("Too large")); req.destroy(); } else chunks.push(c); });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function summarise(req, body) {
  const type = req.headers["content-type"] || "";
  if (type.startsWith("application/x-www-form-urlencoded")) {
    // Never print passwords, even in a training server
    return Object.fromEntries([...new URLSearchParams(body.toString())].map(([k, v]) => [k, /password/i.test(k) ? "••••" : v]));
  }
  if (type.startsWith("multipart/form-data")) {
    const names = [...body.toString("latin1").matchAll(/name="([^"]*)"(?:; filename="([^"]*)")?/g)];
    return Object.fromEntries(names.map(([, n, f]) => [n, f !== undefined ? `[file] ${f || "(none)"}` : "…"]));
  }
  return {};
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (req.method === "POST") {
      console.log(`POST ${url.pathname}`, summarise(req, await readBody(req)));
      res.writeHead(303, { location: "/thank-you.html" });        // 303 See Other: "now GET this page"
      return res.end();
    }
    let file = path.normalize(path.join(ROOT, decodeURIComponent(url.pathname)));
    if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end("Forbidden"); }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) {
      res.writeHead(404, { "content-type": TYPES[".html"] });
      return fs.createReadStream(path.join(ROOT, "404.html")).pipe(res);
    }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  } catch (error) {
    res.writeHead(500, { "content-type": "text/plain" });
    res.end("Server error: " + error.message);
  }
}).listen(PORT, () => console.log(`ShopLite running: http://localhost:${PORT}`));
