// 03 · Blocking the event loop:  node examples/03-blocking.ts
// Open http://localhost:3003/fast in one tab and http://localhost:3003/block in another, then reload /fast:
// it waits until /block finishes, because one thread runs all your JavaScript.
import { createServer } from "node:http";
import { setTimeout as sleep } from "node:timers/promises";

function busyFor(ms: number) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    // a CPU-heavy loop (hashing, image resizing, a huge JSON.parse…): nothing else can run meanwhile
  }
}

createServer(async (req, res) => {
  const started = Date.now();
  if (req.url === "/block") busyFor(5000); // blocks every other request for 5 s
  if (req.url === "/wait") await sleep(5000); // waits 5 s without blocking: other requests are served meanwhile
  res.end(`${req.url} answered after ${Date.now() - started} ms\n`);
}).listen(3003, () => console.log("Try /fast, /wait and /block on http://localhost:3003"));
