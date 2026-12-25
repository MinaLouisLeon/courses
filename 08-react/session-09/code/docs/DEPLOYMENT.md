# Deploying ShopLite Admin

`npm run build` type-checks, then writes a static site to `dist/`: `index.html`, hashed JavaScript and CSS in
`dist/assets/` (safe to cache forever), and everything from `public/`. Check it locally with `npm run preview`.

## Environment variables

Vite reads `.env`, `.env.local`, `.env.production`… at **build time** and replaces `import.meta.env.VITE_*` in the
code. They end up in the JavaScript that anyone can read: **never put secrets** (API keys, passwords) in them.

| Variable | Here | With the real API |
|---|---|---|
| `VITE_API_URL` | `/api` | `https://api.shoplite.example/api` |
| `VITE_MOCK_API` | `true` (the mock API runs in the browser) | `false` |

Set them in the hosting provider's dashboard, or in `.env.production`.

## Single-page app routing

The server must answer **every** path with `index.html`, or refreshing `/products/lamp` gives a 404. This project has
the rule for each host:

| Host | File |
|---|---|
| Netlify | `public/_redirects` (or `netlify.toml`) |
| Vercel | `vercel.json` |
| GitHub Pages | none possible: the workflow copies `index.html` to `404.html` |
| nginx | `try_files $uri /index.html;` (Course 11, Docker) |

## Hosts

- **Netlify / Vercel / Cloudflare Pages:** connect the GitHub repository; build command `npm run build`, output
  folder `dist`. Every pull request gets its own preview URL.
- **GitHub Pages:** `.github/workflows/deploy.yml` lints, tests, builds with `--base=/<repo>/` and deploys on every
  push to `main` (Settings → Pages → Source: GitHub Actions).
- **Your own server or a container:** copy `dist/` behind nginx (Course 11).

## Before going live

- [ ] `npm run lint`, `npm test`, `npm run build` pass in CI
- [ ] Lighthouse on the preview: performance, accessibility, best practices ≥ 90
- [ ] Refresh a deep link (`/products/lamp`): no 404
- [ ] The right `VITE_API_URL`, and mocks off when the real API exists
- [ ] Error tracking (for example Sentry) and analytics with Core Web Vitals (Session 7)
