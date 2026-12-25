// TODO 5: make the app work offline.
const CACHE = "sketch-v1";
const FILES = [
  // TODO: list every file the app needs: "./", "index.html", "app.css", "app.js", the manifest and the icons
];

// install: open the cache and add all FILES (use event.waitUntil)
self.addEventListener("install", (event) => {
  // TODO
});

// fetch: answer from the cache first, and fall back to the network
self.addEventListener("fetch", (event) => {
  // TODO
});
