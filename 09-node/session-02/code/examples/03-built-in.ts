// 03 · Built-in and popular middleware:  npm run example 03, then open http://localhost:3103
import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";

const app = express();

// Third-party (npm) middleware
app.use(morgan("dev")); // a log line per request: "GET /api/hello 200 1.2 ms"
app.use(helmet()); // security headers: no MIME sniffing, no framing, a Content-Security-Policy…
app.use(cors({ origin: "http://localhost:5173" })); // let the React dev server call this API from the browser

// Express's built-in middleware
app.use(express.json({ limit: "100kb" })); // Content-Type: application/json → req.body (bigger bodies: 413)
app.use(express.urlencoded({ extended: false })); // an HTML <form> post → req.body
app.use(express.static("public")); // files: public/index.html at /, public/images/… at /images/…
// express.text() and express.raw() read text and binary bodies (for example webhooks that must check a signature)

app.post("/api/echo", (req, res) => res.json({ type: req.get("Content-Type"), body: req.body }));

app.post("/subscribe", (req, res) => {
  // from <form method="post" action="/subscribe"><input name="email"></form>
  res.send(`<p>Subscribed ${String(req.body.email ?? "").replace(/[<>&"]/g, "")}. <a href="/">Back</a></p>`);
});

// The router is "built-in middleware" too: a mini app you mount at a path (example 04)
const api = express.Router();
api.get("/hello", (_req, res) => res.json({ message: "Hello from a router" }));
app.use("/api", api);

app.listen(3103, () => console.log("http://localhost:3103  (static files from public/)"));
