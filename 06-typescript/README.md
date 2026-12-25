# Course 06: TypeScript

Four sessions on TypeScript for React developers: the type system, the language features behind typed code, TypeScript
with React (and decorators, for reading Angular and NestJS code), and practical work on errors, debugging, code quality
and migration. Every task is checked automatically: by `tsc` (including type-level checks that reject `any`) and by
`node --test` or Vitest. The course project is milestone 4 of **ShopLite**: its JavaScript rewritten in strict
TypeScript.

| Session | Title | Guide | Slides | Code |
|---|---|---|---|---|
| 1 | Introduction to TypeScript | `session-01/instructor-guide.pdf` | `session-01/slides.pptx` | `session-01/code/` |
| 2 | Advanced TypeScript Features | `session-02/instructor-guide.pdf` | `session-02/slides.pptx` | `session-02/code/` |
| 3 | TypeScript with React | `session-03/instructor-guide.pdf` | `session-03/slides.pptx` | `session-03/code/` |
| 4 | Practical Applications and Best Practices | `session-04/instructor-guide.pdf` | `session-04/slides.pptx` | `session-04/code/` |
| — | Course project: ShopLite milestone 4 | `project/README.md` | — | `project/starter/`, reference in `../shoplite/` |

Each session's source is `content.md`. Rebuild the PDFs and decks after editing:

```bash
npm run build -- 06-typescript
```

Each session's `code/` folder is its own npm project: run `npm install` there once. Sessions 1 and 2 run TypeScript
directly with Node.js; Sessions 3 and 4 are Vite + React + Vitest workspaces with an `npm run task <folder>` checker.
TypeScript projects are linted with **oxlint** (as in the Vite template), because typescript-eslint doesn't support
TypeScript 7 yet.

## Topics

**Session 1:** what TypeScript is, the same bug in JavaScript and TypeScript, benefits and costs, where TypeScript is
today · installing TypeScript, `tsconfig.json`, two ways to run TypeScript (`tsc` and Node.js type stripping) · a Vite
React TypeScript project · annotations and inference · primitive types, arrays and tuples, object types and aliases,
typed functions · union and literal types, narrowing, discriminated unions · `as const` · `any` and `unknown` ·
assertions, `!` and `satisfies` · Homework one: ShopLite models

**Session 2:** optional, default and rest parameters, function types and callbacks, overloads, type predicates ·
interfaces, interface vs type alias · classes with types, parameter properties (and why the course avoids them) ·
inheritance, `abstract`, `override`, `implements`, polymorphism and `instanceof`, when to use classes · generic
functions, constraints and `keyof`, generic types and classes, `Result<T, E>`, utility types · modules, import paths,
`.d.ts` files · Homework two: a generic repository and an order service

**Session 3:** the Vite React TypeScript project and who checks the types · typing props, `children` and `ReactNode`,
`ComponentProps` · `useState`, `useReducer` with discriminated unions · typing events and refs, `ref` as a prop ·
generic custom hooks · typed context with a guard hook · generic components · a type-safe service layer and request
state as a union · decorators: method, class, field, accessor, factories · decorator metadata · decorators in Angular ·
Homework three: a typed product browser

**Session 4:** `unknown` in `catch`, custom error classes, `cause` · throwing vs returning a `Result` · type guards and
assertion functions for outside data · reading compiler errors · debugging with VS Code and source maps · stricter
compiler flags · linting · clean, maintainable TypeScript · refactoring in small steps · migrating JavaScript (`allowJs`,
`// @ts-check`, JSDoc) · hands-on: converting a JavaScript React app with five bugs · the course project

## Deprecated → Modern boxes

Compile-then-run and ts-node → Node.js type stripping · enums → literal unions and `as const` · namespaces and
`/// <reference>` → ES modules · `React.FC`, `PropTypes` and `defaultProps` → typed props with default values ·
`forwardRef` → `ref` as a prop · `experimentalDecorators` and `emitDecoratorMetadata` → standard decorators ·
`@ts-ignore` → `@ts-expect-error` · TSLint → typescript-eslint and oxlint

## Requirements

Node.js 22.18 or newer (for type stripping; all code is tested on Node 22), TypeScript 7.0, VS Code, and Chrome or Edge
with DevTools.
