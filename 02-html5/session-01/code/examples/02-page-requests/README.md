# The "magic" of page requests: demo

1. Open `index.html` with Live Server (so it is served over `http://`, like a real site).
2. Open DevTools (F12) → **Network** tab. Tick **Disable cache**.
3. Reload (Ctrl+R). Point out:
   - the first request is the HTML document (type `document`),
   - the browser then finds `style.css`, `app.js` and `mouse.jpg` in the HTML and requests them,
   - each row shows the **status** (200 = OK), the **type**, the **size** and the **time**.
4. Click the HTML request → **Headers**: the request method (GET), the URL and the response headers.
5. Rename `mouse.jpg` in the HTML to `mouse2.jpg` and reload: the image request fails with **404 Not Found**.
6. Bonus: open a real site (e.g. wikipedia.org) and compare the number of requests.
