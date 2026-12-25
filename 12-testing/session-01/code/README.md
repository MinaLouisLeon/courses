# Session code

Two copies of the same project: `jest/` and `vitest/`. The spec, the code, the tests, the tasks and the scripts are
the same; only the test runner differs (compare `jest/jest.config.js` + `babel.config.json` with
`vitest/vitest.config.ts`, and `import { …, jest } from "@jest/globals"` with `import { …, vi } from "vitest"`).
Use the folder that matches the guide and deck you're following.
