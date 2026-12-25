// Task 01: ShopLite Admin's API client. See README.md for what each part must do.
export class ApiError extends Error {
  readonly status: number;
  readonly fieldErrors: Record<string, string>;

  constructor(status: number, message: string, fieldErrors: Record<string, string> = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

let authToken: string | null = null;
export function setAuthToken(token: string | null) {
  authToken = token;
}

interface Options {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  query?: Record<string, string | number | undefined>;
  signal?: AbortSignal;
}

export async function apiFetch<T>(path: string, options: Options = {}): Promise<T> {
  // TODO: build the URL from "/api" + path (against window.location.origin) and the query; send JSON;
  // add the Authorization header; turn failures into ApiError; return undefined for 204
  void authToken;
  const response = await fetch(new URL(`/api${path}`, window.location.origin), { method: options.method });
  return (await response.json()) as T;
}
