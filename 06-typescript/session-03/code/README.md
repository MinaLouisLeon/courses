# Session 3 code: TypeScript with React

One Vite + React + TypeScript project with Vitest for the tests. Install once:

```bash
cd code
npm install
npm run dev                          # the examples gallery at http://localhost:5173
npm run check                        # type-check the examples
npm run task tasks/01-props          # check one task: tsc on that folder, then its tests
npm run decorators                   # the decorator examples (compiled with tsc, run with Node.js)
```

| Folder | What's inside |
|---|---|
| `examples/` | A gallery: props, state, events, refs, hooks, context, generic components, a typed service |
| `decorators/` | Standard decorators (method, class, field, accessor, metadata) and the legacy style |
| `tasks/01-props/` | Type four components' props |
| `tasks/02-state-events/` | A typed reducer, a coupon form (state, events, ref), a quantity stepper |
| `tasks/03-context-generics/` | A typed cart context, generic `List<T>` and `Select<T>` |
| `solutions/` | Solutions for every task and the homework |
| `assignments/homework-three/` | A typed product browser: service, custom hook, component |

`types.check.tsx` in each task holds type-level checks, such as "this JSX must be an error".
