# Session 4 code: practical applications

One workspace for the whole session. Install once:

```bash
cd code
npm install
node examples/01-errors/errors.ts     # run any example file directly
npm run check                         # type-check the examples (with the extra strict flags)
npm run task tasks/01-errors          # check one task: tsc on that folder, then its tests
npm run dev:hands-on                  # the JavaScript cart app to convert
npm run lint                          # oxlint, with no-explicit-any and ban-ts-comment
```

| Folder | What's inside |
|---|---|
| `examples/01-errors/` | Custom error classes, `unknown` in catch, `toError`, `cause`, `finally` |
| `examples/02-result-or-throw/` | Throwing vs returning a `Result`, and `attempt()` |
| `examples/03-validation/` | Type guards, an assertion function, parsing a products file with bad items |
| `examples/04-debugging/` | A bug to find with the VS Code debugger; `@ts-expect-error` vs `@ts-ignore` |
| `examples/05-strict-flags/` | `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`, `noImplicitReturns` |
| `examples/06-refactoring/` | The same checkout logic before and after refactoring |
| `examples/07-migrating/` | A JavaScript file with JSDoc and `// @ts-check`, the `.ts` version, a migration tsconfig |
| `tasks/` and `solutions/` | 01 error handling, 02 validation, 03 refactoring |
| `hands-on/starter/` | A JavaScript React cart with five bugs, to convert to TypeScript (solution in `solutions/hands-on/`) |

`.vscode/launch.json` has a "Debug current .ts file" configuration (open the `code` folder in VS Code).
