// Settings from .env (Vite puts VITE_* variables on import.meta.env). Jest has no import.meta.env, so default everything.
const env: Partial<Record<string, string>> = (import.meta as { env?: Record<string, string> }).env ?? {};

/** Where the API lives: "/api" (the pretend API now, the Express API in milestone 7) or a full URL. */
export const API_URL = env.VITE_API_URL ?? "/api";
/** Start the pretend API (MSW) in the browser. Set VITE_API_MOCK=false once a real API answers. */
export const API_MOCK = env.VITE_API_MOCK !== "false";
