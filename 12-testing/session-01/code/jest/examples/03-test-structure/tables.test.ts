// One test, many examples: a table taken straight from the acceptance criteria. Each row is reported separately.
import { describe, expect, it } from "@jest/globals";
import { checkReturn } from "../../src/returns/returns.ts";
import { aReturn, anOrder, cairoNoon } from "../../test/factories.ts";

describe("the return window, day by day (BR-1)", () => {
  it.each([
    { today: "2026-12-01", accepted: true }, // the delivery day
    { today: "2026-12-14", accepted: true },
    { today: "2026-12-15", accepted: true }, // the last day
    { today: "2026-12-16", accepted: false }, // one day late
    { today: "2027-01-15", accepted: false },
  ])("on $today: accepted $accepted", ({ today, accepted }) => {
    expect(checkReturn(anOrder(), { lines: [aReturn()] }, cairoNoon(today)).ok).toBe(accepted);
  });
});
