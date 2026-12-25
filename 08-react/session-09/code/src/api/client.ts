// The one place that talks HTTP. Every request goes through apiFetch: base URL, JSON, auth header, errors.
const BASE = import.meta.env.VITE_API_URL ?? "/api";

/** An error from the API, with the HTTP status (0 = the network failed) and field errors for 422 responses. */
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
/** Set by AuthProvider when the user signs in or out. */
export function setAuthToken(token: string | null) {
  authToken = token;
}

interface Options {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  query?: Record<string, string | number | undefined>;
  signal?: AbortSignal;
}

export async function apiFetch<T>(path: string, { method = "GET", body, query, signal }: Options = {}): Promise<T> {
  const url = new URL(`${BASE}${path}`, window.location.origin); // works for "/api" and "https://api.example.com"
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  }
  const headers: Record<string, string> = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  let response: Response;
  try {
    response = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal });
  } catch (error) {
    if (signal?.aborted) throw error; // cancelled on purpose: let the caller ignore it
    throw new ApiError(0, "Network error: check your connection.");
  }

  if (response.status === 204) return undefined as T;
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const payload = (data ?? {}) as { message?: string; errors?: Record<string, string> };
    throw new ApiError(response.status, payload.message ?? `Request failed (${response.status})`, payload.errors);
  }
  return data as T;
}
