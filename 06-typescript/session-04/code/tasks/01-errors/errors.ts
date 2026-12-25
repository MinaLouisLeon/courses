// Task 01: error handling. Replace each TODO.

// 1. ValidationError: extends Error, name "ValidationError", a readonly field (string), and a constructor
//    (field, message, options?: ErrorOptions) that passes message and options to super
export class ValidationError {} // TODO

// 2. HttpError: extends Error, name "HttpError", readonly status (number), constructor (status, url) with the message
//    `${url}: HTTP ${status}`
export class HttpError {} // TODO

// 3. toError(value: unknown): Error. An Error is returned as it is; a string becomes new Error(string);
//    anything else becomes new Error(JSON.stringify(value))
export function toError(value) {
  // TODO
}

// 4. parseQuantity(text: string): number. Throws new ValidationError("qty", "Choose a quantity from 1 to 5") unless
//    the text is a whole number from 1 to 5
export function parseQuantity(text) {
  // TODO
}

// 5. describeError(error: unknown): string, for messages shown to customers:
//    ValidationError → "qty: Choose a quantity from 1 to 5" (field, colon, message)
//    HttpError 404 → "We couldn't find that."   HttpError 500 or more → "The server had a problem. Try again."
//    other HttpError → "Something went wrong (HTTP 403)."   any other value → "Something went wrong."
export function describeError(error) {
  // TODO
}

// 6. loadCart(json: string | null): unknown. JSON.parse the text (null → []). If parsing fails, throw
//    new Error("Saved cart is damaged", { cause: <the original error> })
export function loadCart(json) {
  // TODO
}
