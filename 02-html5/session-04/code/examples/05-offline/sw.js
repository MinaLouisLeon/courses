// A service worker: a script the browser runs in the background, between the page and the network.
const CACHE = "shoplite-v1";                   // change the version to replace the cache
const FILES = ["./", "index.html", "about.html", "offline.html", "app.css", "icons/icon.svg", "manifest.webmanifest"];

// 1. install: download and save the files we want offline
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
  self.skipWaiting();                          // activate this version straight away
});

// 2. activate: delete old caches from previous versions
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();                        // control open pages immediately
});

// 3. fetch: decide where every request is answered from
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate") {
    // Pages: network first (fresh content), cache if offline, offline page if not cached
    event.respondWith(
      fetch(event.request).catch(async () => (await caches.match(event.request)) || caches.match("offline.html"))
    );
    return;
  }

  // Everything else (CSS, images…): cache first, network if not cached
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
