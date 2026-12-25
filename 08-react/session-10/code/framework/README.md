# ShopLite storefront: React Router framework mode

The same React, but each URL chooses **how** it's rendered (`react-router.config.ts`):

| URL | Rendering | Why |
|---|---|---|
| `/` | **SSR** on every request (`loader` + `headers` for CDN caching) | Live stock |
| `/products/:id` | **SSG**: prerendered at build time | Fast, cacheable, search-engine friendly |
| `/about` | **SSG** | Never changes between deployments |
| `/cart` | SSR shell, filled in the browser | The cart lives in `localStorage` |

```bash
npm install
npm run dev                 # http://localhost:5173
npm run typecheck           # generates route types (./+types/…) and runs tsc
npm run build               # build/client (static files + prerendered HTML) and build/server
npm start                   # the production server on http://localhost:3000
```

After `npm run build`, look at `build/client/products/lamp/index.html` (a prerendered page) and compare the time on
`/` between two refreshes (server-rendered). Deploy with `Dockerfile` (Course 11), or to a Node.js host; with
`ssr: false`, `build/client` alone is a static site for any CDN.
