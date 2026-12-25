// 05 · Your first Express server:  node --watch examples/05-first-express.ts
// --watch restarts Node.js whenever you save a file (no nodemon needed since Node.js 22).
import express from "express";

const app = express();

app.get("/", (_req, res) => {
  res.send("<h1>Hello from Express</h1>"); // send() picks the Content-Type: text/html for a string
});

app.get("/api/hello", (_req, res) => {
  res.json({ message: "Hello, ShopLite!" }); // json() sets application/json and stringifies
});

app.listen(3005, () => console.log("http://localhost:3005  and  http://localhost:3005/api/hello"));
