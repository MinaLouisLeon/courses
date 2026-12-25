// The tests in the order they were written. Each cycle: write one failing test (red), the least code to pass it
// (green), then improve the code with every test still passing (refactor). README.md shows the code after each cycle.
import { describe, expect, it } from "@jest/globals";
import { deliveryEstimate } from "./deliveryEstimate.ts";

describe("deliveryEstimate", () => {
  // Cycle 1. Red: deliveryEstimate doesn't exist. Green: return { from: "2026-12-22", to: "2026-12-23" } (yes, hard-coded).
  it("delivers in Cairo 1–2 business days after a morning order", () => {
    expect(deliveryEstimate("Cairo", "2026-12-21", 10)).toEqual({ from: "2026-12-22", to: "2026-12-23" }); // Monday
  });

  // Cycle 2. Red: the hard-coded answer fails. Green: add 1 and 2 days. A second example forces the real rule.
  it("counts from the order day", () => {
    expect(deliveryEstimate("Cairo", "2026-12-15", 9)).toEqual({ from: "2026-12-16", to: "2026-12-17" });
  });

  // Cycle 3. Red: Thursday + 1 day is Friday. Green: use addBusinessDays. Refactor: name the NEAR governorates.
  it("skips Friday and Saturday", () => {
    expect(deliveryEstimate("Giza", "2026-12-24", 11)).toEqual({ from: "2026-12-27", to: "2026-12-28" });
  });

  // Cycle 4. Red: Aswan gets 1–2 days. Green: [3, 5] outside NEAR.
  it("takes 3–5 business days outside Cairo, Giza and Alexandria", () => {
    expect(deliveryEstimate("Aswan", "2026-12-21", 10)).toEqual({ from: "2026-12-24", to: "2026-12-28" });
  });

  // Cycle 5. Red: an afternoon order is treated like a morning one. Green: the 14:00 cutoff. Refactor: CUTOFF_HOUR.
  it("dispatches orders after 14:00 the next business day", () => {
    expect(deliveryEstimate("Cairo", "2026-12-21", 15)).toEqual({ from: "2026-12-23", to: "2026-12-24" });
  });

  // Cycle 6. A question the test list raised: an order placed on Friday morning? It waits for Sunday's dispatch.
  it("dispatches weekend orders on Sunday", () => {
    expect(deliveryEstimate("Alexandria", "2026-12-25", 9)).toEqual({ from: "2026-12-28", to: "2026-12-29" });
  });

  // The boundary, written once the rule was clear: exactly 14:00 is already "after".
  it("treats exactly 14:00 as after the cutoff", () => {
    expect(deliveryEstimate("Cairo", "2026-12-21", 14).from).toBe("2026-12-23");
  });
});
