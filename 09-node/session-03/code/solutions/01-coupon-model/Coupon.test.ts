import { describe, expect, it } from "vitest";
import mongoose from "mongoose";
import { Coupon } from "./Coupon.ts";

const errorsOf = async (doc: InstanceType<typeof Coupon>) => {
  try {
    await doc.validate();
    return {};
  } catch (error) {
    return Object.fromEntries(Object.entries((error as mongoose.Error.ValidationError).errors).map(([k, e]) => [k, e.message]));
  }
};

describe("Task 01: the Coupon model", () => {
  it("cleans the code and fills in defaults", async () => {
    const c = await Coupon.create({ code: " welcome10 ", kind: "percent", value: 10 });
    expect(c.code).toBe("WELCOME10");
    expect(c.minSubtotal).toBe(0);
    expect(c.active).toBe(true);
    expect(c.expiresAt).toBeNull();
    expect(c.createdAt).toBeInstanceOf(Date);
  });

  it("checks every field, with these messages", async () => {
    const errors = await errorsOf(new Coupon({ code: "X!", kind: "half", value: 0, minSubtotal: -1 }));
    expect(Object.keys(errors).sort()).toEqual(["code", "kind", "minSubtotal", "value"]);
    expect(errors.code).toBe("Codes are 4–12 letters and digits");
    expect(errors.kind).toBe("kind is percent or amount");
  });

  it("allows 1–90 for percent coupons and whole pounds for amount coupons", async () => {
    expect(Object.keys(await errorsOf(new Coupon({ code: "HALF", kind: "percent", value: 95 })))).toEqual(["value"]);
    expect(await errorsOf(new Coupon({ code: "SAVE200", kind: "amount", value: 200 }))).toEqual({});
    expect(Object.keys(await errorsOf(new Coupon({ code: "SAVE", kind: "amount", value: 12.5 })))).toEqual(["value"]);
  });

  it("refuses a second coupon with the same code (a unique index)", async () => {
    await Coupon.init(); // wait for the indexes to be built
    await Coupon.create({ code: "FREESHIP", kind: "amount", value: 85 });
    await expect(Coupon.create({ code: "freeship", kind: "amount", value: 60 })).rejects.toMatchObject({ code: 11000 });
  });

  it("works out discounts: percent, amount (never more than the subtotal), minimum, expired, inactive", async () => {
    const now = new Date("2026-12-24T12:00:00Z");
    const pct = new Coupon({ code: "WELCOME10", kind: "percent", value: 10 });
    const amt = new Coupon({ code: "SAVE200", kind: "amount", value: 200, minSubtotal: 1000 });
    const old = new Coupon({ code: "EID2026", kind: "percent", value: 20, expiresAt: new Date("2026-04-01") });
    const off = new Coupon({ code: "OFFLINE", kind: "percent", value: 15, active: false });
    expect(pct.discountFor(1055, now)).toBe(106);
    expect(amt.discountFor(999, now)).toBe(0);
    expect(amt.discountFor(1500, now)).toBe(200);
    expect(new Coupon({ code: "BIG", kind: "amount", value: 500 }).discountFor(300, now)).toBe(300);
    expect(old.discountFor(1000, now)).toBe(0);
    expect(off.discountFor(1000, now)).toBe(0);
  });

  it("finds a usable coupon by code, in any case", async () => {
    await Coupon.create([
      { code: "WELCOME10", kind: "percent", value: 10 },
      { code: "EID2026", kind: "percent", value: 20, expiresAt: new Date("2026-04-01") },
      { code: "OFFLINE", kind: "percent", value: 15, active: false },
    ]);
    const now = new Date("2026-12-24T12:00:00Z");
    expect((await Coupon.findUsable("welcome10", now))?.code).toBe("WELCOME10");
    expect(await Coupon.findUsable("EID2026", now)).toBeNull();
    expect(await Coupon.findUsable("OFFLINE", now)).toBeNull();
  });
});
