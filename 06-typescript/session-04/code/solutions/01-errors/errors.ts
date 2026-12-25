// Solution: Task 01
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

export function toError(value: unknown): Error {
  if (value instanceof Error) return value;
  if (typeof value === "string") return new Error(value);
  return new Error(JSON.stringify(value));
}

export function parseQuantity(text: string): number {
  const qty = Number(text);
  if (text.trim() === "" || !Number.isInteger(qty) || qty < 1 || qty > 5) {
    throw new ValidationError("qty", "Choose a quantity from 1 to 5");
  }
  return qty;
}

export function describeError(error: unknown): string {
  if (error instanceof ValidationError) return `${error.field}: ${error.message}`;
  if (error instanceof HttpError) {
    if (error.status === 404) return "We couldn't find that.";
    if (error.status >= 500) return "The server had a problem. Try again.";
    return `Something went wrong (HTTP ${error.status}).`;
  }
  return "Something went wrong.";
}

export function loadCart(json: string | null): unknown {
  if (json === null) return [];
  try {
    return JSON.parse(json) as unknown;
  } catch (error) {
    throw new Error("Saved cart is damaged", { cause: error });
  }
}
