# Autoprefixer demo

```bash
npm install
npm run build
```

Compare `src/styles.css` (what you write) with `dist/styles.css` (what browsers get). The `browserslist` field in
`package.json` says which browsers to support; change it to `"last 1 Chrome version"` and build again: the prefixes
disappear. Vite (React projects) runs Autoprefixer for you when it's installed with a PostCSS config.
