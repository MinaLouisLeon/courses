import { describe, expect, it } from "@jest/globals";
import { addBusinessDays, cairoDate, daysBetween, isBusinessDay } from "./dates.ts";

describe("cairoDate", () => {
  it("gives the calendar date in Cairo, not in the computer's time zone", () => {
    expect(cairoDate(new Date("2026-12-01T22:30:00Z"))).toBe("2026-12-02"); // 00:30 in Cairo
    expect(cairoDate(new Date("2026-12-01T21:59:00Z"))).toBe("2026-12-01"); // 23:59 in Cairo
  });

  it("follows Egypt's summer time (UTC+3)", () => {
    expect(cairoDate(new Date("2026-07-01T21:30:00Z"))).toBe("2026-07-02"); // 00:30 in Cairo in summer
  });
});

describe("daysBetween", () => {
  it.each([
    ["2026-12-01", "2026-12-15", 14],
    ["2026-12-15", "2026-12-01", -14],
    ["2026-02-28", "2026-03-01", 1],
    ["2028-02-28", "2028-03-01", 2], // a leap year
    ["2026-12-31", "2027-01-01", 1],
  ])("from %s to %s is %i days", (from, to, days) => {
    expect(daysBetween(from, to)).toBe(days);
  });
});

describe("business days", () => {
  it.each([
    ["2026-12-25", false], // Friday
    ["2026-12-26", false], // Saturday
    ["2026-12-27", true], // Sunday
    ["2026-12-24", true], // Thursday
  ])("%s is a business day: %s", (date, expected) => {
    expect(isBusinessDay(date)).toBe(expected);
  });

  it("[RET-12] skips Fridays and Saturdays when adding business days", () => {
    expect(addBusinessDays("2026-12-24", 7)).toBe("2027-01-04");
  });

  it("adds nothing for zero days", () => {
    expect(addBusinessDays("2026-12-25", 0)).toBe("2026-12-25");
  });

  it("lands on Sunday when one business day is added on a Thursday", () => {
    expect(addBusinessDays("2026-12-24", 1)).toBe("2026-12-27");
  });
});
