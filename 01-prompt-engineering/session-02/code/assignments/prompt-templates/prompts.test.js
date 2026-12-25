import { test } from "node:test";
import assert from "node:assert/strict";
import { placeholders } from "./template.js";
import { EXPLAIN_ERROR, explainErrorPrompt } from "./prompts.js";

test("EXPLAIN_ERROR has the placeholders error and code", () => {
  assert.deepEqual(placeholders(EXPLAIN_ERROR), ["error", "code"]);
});

test("explainErrorPrompt throws when code is missing", () => {
  assert.throws(() => explainErrorPrompt({ error: "x is not defined" }), /code/);
});

// TODO: tests for your own templates and your schema.
