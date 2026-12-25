import { describe, expect, it } from "vitest";
import { describeError, HttpError, loadCart, parseQuantity, toError, ValidationError } from "./errors.ts";

describe("error classes", () => {
  it("ValidationError", () => {
    const cause = new Error("low level");
    const error = new ValidationError("qty", "Too many", { cause });
    expect(error).toBeInstanceOf(Error);
    expect([error.name, error.field, error.message, error.cause]).toEqual(["ValidationError", "qty", "Too many", cause]);
  });
  it("HttpError", () => {
    const error = new HttpError(404, "/api/products/x");
    expect(error).toBeInstanceOf(Error);
    expect([error.name, error.status, error.message]).toEqual(["HttpError", 404, "/api/products/x: HTTP 404"]);
  });
});

describe("helpers", () => {
  it("toError", () => {
    const e = new TypeError("x");
    expect(toError(e)).toBe(e);
    expect(toError("oops").message).toBe("oops");
    expect(toError({ code: 7 }).message).toBe('{"code":7}');
  });
  it("parseQuantity", () => {
    expect(parseQuantity("3")).toBe(3);
    for (const bad of ["0", "6", "2.5", "two", ""]) {
      expect(() => parseQuantity(bad)).toThrow(ValidationError);
    }
  });
  it("describeError", () => {
    let caught: unknown;
    try {
      parseQuantity("9");
    } catch (error) {
      caught = error;
    }
    expect(describeError(caught)).toBe("qty: Choose a quantity from 1 to 5");
    expect(describeError(new HttpError(404, "/x"))).toBe("We couldn't find that.");
    expect(describeError(new HttpError(503, "/x"))).toBe("The server had a problem. Try again.");
    expect(describeError(new HttpError(403, "/x"))).toBe("Something went wrong (HTTP 403).");
    expect(describeError("text")).toBe("Something went wrong.");
    expect(describeError(new Error("internal detail"))).toBe("Something went wrong.");
  });
  it("loadCart wraps parse errors with a cause", () => {
    expect(loadCart(null)).toEqual([]);
    expect(loadCart('[{"id":"lamp","qty":1}]')).toEqual([{ id: "lamp", qty: 1 }]);
    try {
      loadCart("[{");
      expect.unreachable();
    } catch (error) {
      expect(toError(error).message).toBe("Saved cart is damaged");
      expect(toError(error).cause).toBeInstanceOf(SyntaxError);
    }
  });
});
