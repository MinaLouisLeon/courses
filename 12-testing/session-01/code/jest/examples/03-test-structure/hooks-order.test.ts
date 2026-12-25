// When each hook runs. Read the expected log at the end: beforeAll once, beforeEach/afterEach around every test.
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from "@jest/globals";

const log: string[] = [];

describe("hooks", () => {
  // expensive, read-only setup: start a test database, read a big file
  beforeAll(() => {
    log.push("beforeAll");
  });
  // fresh state for every test
  beforeEach(() => {
    log.push("beforeEach");
  });
  // undo what the test changed
  afterEach(() => {
    log.push("afterEach");
  });
  // stop what beforeAll started
  afterAll(() => {
    log.push("afterAll");
  });

  it("first", () => {
    log.push("test 1");
  });
  it("second", () => {
    log.push("test 2");
  });
});

describe("after the hooks above", () => {
  it("ran them in this order", () => {
    expect(log).toEqual(["beforeAll", "beforeEach", "test 1", "afterEach", "beforeEach", "test 2", "afterEach", "afterAll"]);
  });
});
