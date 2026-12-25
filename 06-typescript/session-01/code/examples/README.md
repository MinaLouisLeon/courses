# Session 1 examples

Install once in the `code` folder, then run any example directly with Node.js 22.18 or newer (Node strips the types and
runs the file):

```bash
cd code
npm install
node examples/02-basic-types/types.ts
npx tsc -p examples        # type-check every example (no output = no errors)
```

| Folder | Topic |
|---|---|
| `01-why-typescript/` | The same buggy cart in JavaScript (`why.js`, runs and gives wrong answers) and TypeScript (`why.ts`, tsc finds the bugs) |
| `02-basic-types/` | Primitives, inference, arrays, tuples, object types, aliases, optional and readonly properties, functions, null |
| `03-unions-and-narrowing/` | Literal types, unions, narrowing with `typeof`, `in`, `Array.isArray`, discriminated unions, `never`, `as const` |
| `04-any-unknown/` | `any` vs `unknown`, type assertions, the non-null `!`, `satisfies`, `never` |
| `05-inference/` | When TypeScript works out types for you, and when to write them |
| `06-receipt/` | The JavaScript course's receipt, typed |
| `07-vite-react-ts/` | A Vite + React + TypeScript project, as created by `npm create vite@latest -- --template react-ts` |
| `legacy/` | Enums, which need `tsc` to run (see the Deprecated → Modern box) |
