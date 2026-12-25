# Offline web app: service worker + manifest

Serve this folder over HTTP (Live Server, or `python -m http.server 8000`) and open `index.html`.

| File | Job |
|---|---|
| `index.html` | Registers the service worker; links the manifest |
| `sw.js` | The service worker: caches files on **install**, deletes old caches on **activate**, answers requests on **fetch** |
| `offline.html` | Shown for pages that aren't cached when there's no connection |
| `manifest.webmanifest` | Name, icons and colours, so the site can be **installed** like an app (a PWA) |

## Try it

1. Open the page. DevTools → **Application** → **Service workers**: status *activated and running*.
2. **Application → Cache storage → shoplite-v1**: the cached files.
3. **Network** tab → throttling menu → **Offline**. Reload: the page still works. Open `about.html`: works.
   Open `not-cached.html`: you get `offline.html`.
4. **Update**: change `CACHE` to `"shoplite-v2"` in `sw.js` and reload. The new worker installs and the old cache is deleted.
5. In Chrome/Edge, the address bar shows an **Install** button: the manifest makes it an installable app.

Service workers only run on `https://` or `http://localhost`.
