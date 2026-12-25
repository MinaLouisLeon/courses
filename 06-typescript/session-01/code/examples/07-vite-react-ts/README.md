# Example 07: a Vite + React + TypeScript project

This is what `npm create vite@latest shoplite-react-ts -- --template react-ts` creates (November 2026: Vite 8, React 19,
TypeScript 7, oxlint), with the starter page replaced by two typed ShopLite components.

```bash
cd examples/07-vite-react-ts
npm install
npm run dev        # http://localhost:5173 with instant reloads
npm run build      # tsc -b (type check) and then vite build (bundle into dist/)
```

| File | What it does |
|---|---|
| `tsconfig.json` | Points to the two real configs (project references) |
| `tsconfig.app.json` | Settings for `src/` (browser code, JSX) |
| `tsconfig.node.json` | Settings for `vite.config.ts` (Node.js) |
| `src/main.tsx` | Mounts `<App />` into `#root` |
| `src/types.ts` | The `Product` type |
| `src/ProductCard.tsx`, `src/App.tsx` | Typed components (Session 3 covers React typing in depth) |

Vite **does not type-check** while you develop: it just removes the types so the page reloads fast. Type errors show up
in VS Code, and `npm run build` stops if there are any (`tsc -b` runs first).
