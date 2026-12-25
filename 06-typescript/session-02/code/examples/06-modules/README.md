# Example 06: modules

```bash
node examples/06-modules/main.ts
```

| File | Shows |
|---|---|
| `types.ts` | A module of types only (`export type`, `export interface`) |
| `money.ts` | Named value exports |
| `cart.ts` | `import` for values and `import type` for types |
| `index.ts` | A barrel file re-exporting the folder's public API |
| `legacy-lib.js` + `legacy-lib.d.ts` | Typing an untyped JavaScript file with a declaration file |
| `main.ts` | Imports from the barrel |

With `verbatimModuleSyntax`, a type must be imported with `import type` (or `import { type X }`), so it's obvious which
imports disappear when the types are removed.
