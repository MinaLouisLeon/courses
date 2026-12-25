// Error handling:  node examples/01-errors/errors.ts

// 1. Custom error classes: a name, extra fields, and an optional cause
export class ValidationError extends Error {
  override name = "ValidationError";
  readonly field: string;

  constructor(field: string, message: string, options?: ErrorOptions) {
    super(message, options);
    this.field = field;
  }
}

export class HttpError extends Error {
  override name = "HttpError";
  readonly status: number;

  constructor(status: number, url: string) {
    super(`${url}: HTTP ${status}`);
    this.status = status;
  }
}

// 2. Anything can be thrown, so a catch variable is unknown. Turn it into an Error before using it.
export function toError(value: unknown): Error {
  if (value instanceof Error) return value;
  if (typeof value === "string") return new Error(value);
  try {
    return new Error(JSON.stringify(value));
  } catch {
    return new Error(String(value));
  }
}

// 3. One place that turns any error into a message for the user
export function describeError(error: unknown): string {
  if (error instanceof ValidationError) return `${error.field}: ${error.message}`;
  if (error instanceof HttpError) return error.status >= 500 ? "The server had a problem. Try again." : "We couldn't find that.";
  return toError(error).message;
}

function parseQuantity(text: string): number {
  const qty = Number(text);
  if (!Number.isInteger(qty) || qty < 1 || qty > 5) {
    throw new ValidationError("qty", "Choose a quantity from 1 to 5");
  }
  return qty;
}

function loadSettings(json: string): { governorate: string } {
  try {
    return JSON.parse(json) as { governorate: string };
  } catch (error) {
    // 4. Wrap a low-level error in a meaningful one, keeping the original as the cause
    throw new Error("Saved settings are damaged", { cause: error });
  }
}

if (import.meta.main) {
  try {
    parseQuantity("9");
  } catch (error) {
    // error: unknown. Narrow it before reading .message or .field
    console.log("1.", describeError(error));
  }

  try {
    loadSettings("{governorate:");
  } catch (error) {
    const e = toError(error);
    console.log("2.", e.message, "| cause:", toError(e.cause).name);
  }

  try {
    throw "a string, not an Error";      // legal JavaScript, which is why catch gives unknown
  } catch (error) {
    console.log("3.", describeError(error));
  }

  try {
    throw new HttpError(503, "/api/orders");
  } catch (error) {
    console.log("4.", describeError(error));
  } finally {
    console.log("5. finally runs whether or not something was thrown");
  }
}
