// Runs against the API in Compose: docker compose --profile test run --rm tests
import { test } from "node:test";
import assert from "node:assert/strict";

const api = process.env.API_URL ?? "http://localhost:3005";

test("the API and its database are healthy", async () => {
  const res = await fetch(`${api}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "ok", db: "up" });
});

test("every visit is counted in MongoDB", async () => {
  const first = (await (await fetch(api)).json()).visits;
  const second = (await (await fetch(api)).json()).visits;
  assert.equal(second, first + 1);
});
