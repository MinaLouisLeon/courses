// Unit tests: they belong in the repository, not in the production image.
import { test } from "node:test";
import assert from "node:assert/strict";
test("placeholder", () => assert.ok(true));
