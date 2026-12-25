// Fake timers: the test owns the clock, so time-dependent code gives the same result on any day and in any zone.
import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { couponValid, retry } from "./retry.ts";

describe("with fake timers", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers(); // teardown: the next test gets the real clock back
  });

  it("checks expiry against a clock the test sets", () => {
    jest.setSystemTime(new Date("2026-12-31T21:59:59Z")); // 23:59:59 in Cairo
    expect(couponValid("2026-12-31T22:00:00Z")).toBe(true);
    jest.setSystemTime(new Date("2026-12-31T22:00:00Z"));
    expect(couponValid("2026-12-31T22:00:00Z")).toBe(false);
  });

  it("retries after 1 s and 2 s without waiting 3 real seconds", async () => {
    const fn = jest.fn<() => Promise<string>>().mockRejectedValueOnce(new Error("busy")).mockRejectedValueOnce(new Error("busy")).mockResolvedValue("ok");
    const result = retry(fn);

    await jest.advanceTimersByTimeAsync(999);
    expect(fn).toHaveBeenCalledTimes(1); // still waiting for the first delay
    await jest.advanceTimersByTimeAsync(1);
    expect(fn).toHaveBeenCalledTimes(2);
    await jest.advanceTimersByTimeAsync(2000);
    await expect(result).resolves.toBe("ok");
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("gives up after the last try, with the last error", async () => {
    const fn = jest.fn<() => Promise<string>>().mockRejectedValue(new Error("down"));
    const result = retry(fn, 2);
    const check = expect(result).rejects.toThrow("down"); // attach the handler before time moves on
    await jest.advanceTimersByTimeAsync(1000);
    await check;
  });
});
