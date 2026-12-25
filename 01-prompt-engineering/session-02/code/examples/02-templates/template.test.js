// Run with: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { fillTemplate, placeholders } from "./template.js";
import { explainErrorPrompt } from "./prompts.js";

test("lists placeholders once, in order", () => {
  assert.deepEqual(placeholders("{{a}} {{b}} {{ a }}"), ["a", "b"]);
});

test("fills every placeholder", () => {
  assert.equal(fillTemplate("Hi {{name}}!", { name: "Mina" }), "Hi Mina!");
});

test("throws when a value is missing", () => {
  assert.throws(() => fillTemplate("{{a}} {{b}}", { a: "x" }), /Missing value for: b/);
});

test("throws when a value is empty", () => {
  assert.throws(() => fillTemplate("{{a}}", { a: "   " }), /Missing value for: a/);
});

test("explainErrorPrompt puts the error between delimiters", () => {
  const p = explainErrorPrompt({ error: "x is not defined", code: "console.log(x)" });
  assert.match(p, /<error>\nx is not defined\n<\/error>/);
});
