# Task 01: server-side rendering and hydration

In `ssr.tsx` (the page itself, `App.tsx`, is given):

1. **`safeJson(value)`**: `JSON.stringify`, then replace every `<` with `\u003c`, and the characters U+2028 and
   U+2029 with `\u2028` and `\u2029`, so the JSON can't close the `<script>` or break the JavaScript.
2. **`renderPage(data)`**: a complete HTML document starting with `<!doctype html>`, with
   `renderToString(<App {...data} />)` inside `<div id="root">`, then `<script>window.__DATA__=…</script>` (with
   `safeJson`) and `<script type="module" src="/client.js"></script>`.
3. **`hydrate(container)`**: `hydrateRoot(container, <App {...window.__DATA__} />)`, so React attaches to the
   server's HTML instead of re-creating it.

```bash
npm run task tasks/01-ssr     # type check, then 5 tests
```

Solution: `solutions/01-ssr/`. `examples/ssr-server.tsx` does the same with streaming (`npm run build:client && npm run ssr`).
