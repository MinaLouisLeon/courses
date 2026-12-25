# SSR and SSG with nothing but React

```bash
npm install
npm test                                   # examples, tasks, solutions
npm run build:client && npm run ssr        # a streaming SSR server on http://localhost:3001
npm run ssg                                # writes dist/static/index.html once, at build time
npm run task tasks/01-ssr                  # task 01: renderToString, safe JSON, hydrateRoot
npm run task tasks/02-ssg                  # task 02: prerender every page and a sitemap
```

Frameworks (React Router framework mode in `../framework`, Next.js) do all of this for you; doing it once by hand
shows what they do.
