// The four phases of a test: setup, exercise, verify, teardown (Arrange, Act, Assert, plus cleaning up).
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "@jest/globals";
import { exportReturnsCsv } from "./exportCsv.ts";

describe("exportReturnsCsv", () => {
  let folder: string;

  // Setup shared by every test: a fresh, empty folder, so no test sees another's files
  beforeEach(async () => {
    folder = await mkdtemp(path.join(tmpdir(), "returns-"));
  });

  // Teardown: runs even when the test fails, so a failure doesn't leave files behind for the next run
  afterEach(async () => {
    await rm(folder, { recursive: true, force: true });
  });

  it("writes one line per return, after a header", async () => {
    // 1. Setup (Arrange): the data this test needs
    const rows = [
      { id: "R-1", orderId: "SL-1001", total: 317 },
      { id: "R-2", orderId: "SL-1007", total: 1450 },
    ];

    // 2. Exercise (Act): one call to the thing under test
    const file = await exportReturnsCsv(folder, "2026-12-24", rows);

    // 3. Verify (Assert): the observable result
    expect(path.basename(file)).toBe("returns-2026-12-24.csv");
    expect(await readFile(file, "utf8")).toBe("id,order,total\nR-1,SL-1001,317\nR-2,SL-1007,1450\n");

    // 4. Teardown: done by afterEach
  });

  it("writes only the header on a day with no returns", async () => {
    const file = await exportReturnsCsv(folder, "2026-12-25", []);
    expect(await readFile(file, "utf8")).toBe("id,order,total\n");
  });
});
