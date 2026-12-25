# Decorators

Decorators are a TypeScript **language** feature (and a JavaScript proposal at stage 3). React doesn't use them; Angular,
NestJS, TypeORM and MobX do. They generate code, so they can't be stripped by Node.js or Vite: this folder is compiled
with `tsc` and then run with Node.js.

```bash
npm run decorators          # standard decorators (TypeScript 5+)
npm run decorators:legacy   # experimentalDecorators (the old style)
```

| File | Shows |
|---|---|
| `method.ts` | A method decorator that logs calls |
| `class.ts` | A class decorator that registers classes by name, with `addInitializer` |
| `field-accessor.ts` | A field decorator (initial value) and an `accessor` decorator (clamps a quantity) |
| `metadata.ts` | Decorator metadata (`context.metadata`, `Symbol.metadata`) used for form validation |
| `polyfill.ts` | Adds `Symbol.metadata` for Node.js 22 |
| `legacy/legacy.ts` | `experimentalDecorators` (see the Deprecated → Modern box) |
