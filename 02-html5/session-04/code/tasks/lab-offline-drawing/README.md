# Practical lab: Canvas graphics and offline web features

Build **ShopLite Sketch**: a drawing app that saves your drawing in the browser and works with no internet.
The HTML, CSS, manifest and icons are ready. You write the JavaScript in `app.js` and `sw.js`.

Serve the folder over HTTP: **Live Server**, or `python -m http.server 8000` and open `http://localhost:8000`.

| TODO | File | What |
|---|---|---|
| 1 | `app.js` | Draw with pointer events (mouse, pen, touch) using the colour and size inputs |
| 2 | `app.js` | Save the drawing to `localStorage` after each stroke; restore it when the page loads |
| 3 | `app.js` | Clear and Download PNG buttons (stretch: Undo) |
| 4 | `app.js` | Register the service worker |
| 5 | `sw.js` | Cache the app's files on install; answer requests from the cache first |

## Done when

- [ ] You can draw with the mouse (and touch, if you have a touch screen)
- [ ] Reload the page: your drawing is still there
- [ ] DevTools → Application → Service workers shows *activated*; Cache storage lists the files
- [ ] Network → **Offline**, reload: the app still opens and you can keep drawing
- [ ] Download gives you a PNG of your drawing
- [ ] Chrome/Edge show an **Install** button in the address bar (the manifest is linked)

Tip: if your service worker seems stuck on an old version, tick **Update on reload** in Application → Service workers.
