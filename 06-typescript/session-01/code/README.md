# Session 1 code: Introduction to TypeScript

Install once (Node.js 22.18 or newer):

```bash
cd code
npm install
```

| Folder | What's inside |
|---|---|
| `examples/` | Why TypeScript, basic types, unions and narrowing, `any` vs `unknown`, inference, a typed receipt, a Vite + React + TS project, legacy enums |
| `tasks/01-annotate/` | Add types to untyped code until strict mode is happy |
| `tasks/02-find-the-bugs/` | Five real bugs that TypeScript finds in converted JavaScript |
| `tasks/03-unions/` | Literal types, narrowing, a discriminated union, an exhaustive `never` check |
| `solutions/` | Solutions for every task and the homework |
| `assignments/homework-one/` | Types for ShopLite's products, governorates and cart |

In each task folder, `npm test` runs `tsc` (type errors fail the task) and then Node's test runner on the `.ts` files.
`types.check.ts` holds type-level checks, such as "this call must be an error".
