# Session 7 code: performance

One Vite + React + TypeScript project. Install once:

```bash
cd code
npm install
npm run dev                          # the examples gallery at http://localhost:5173
npm run dev:compiler                 # the same gallery with React Compiler: compare the render counts
npm run build && npm run preview     # measure the production build, never the dev server
npm run analyze                      # dist/stats.html: what's inside each JavaScript chunk
npm run task tasks/01-memo           # check one task: tsc on that folder, then its tests
```

| Folder | What's inside |
|---|---|
| `examples/01-measure/` | The `<Profiler>` API and Core Web Vitals with `web-vitals` |
| `examples/02-rendering/` | Why components re-render; moving state down; passing children |
| `examples/03-memo/` | `memo`, `useMemo`, `useCallback`, with render counts |
| `examples/04-transitions/` | `useDeferredValue` and `useTransition` |
| `examples/05-code-splitting/` | `React.lazy`, `Suspense`, preloading, a lazy tab |
| `examples/06-lazy-loading/` | Lazy images, `fetchpriority`, `useInView` with `IntersectionObserver` |
| `tasks/01-memo/` | Stop a product page re-filtering and re-rendering on every keystroke |
| `tasks/02-splitting/` | A lazy reviews panel with preloading, and a lazy image |
| `assignments/homework-seven/` | A virtual list for 2,000 products, and a profiling report |
| `solutions/` | Solutions for every task and the homework |

`src/perf/renderCount.ts` counts renders for the demos and tests (development only). Install the React Developer
Tools browser extension for the Profiler.
