// Settings from .env (Vite puts VITE_* variables on import.meta.env). Jest has no import.meta.env, so default everything.
const env: Partial<Record<string, string>> = (import.meta as { env?: Record<string, string> }).env ?? {};

/** Where the API lives: "/api" (Vite sends it to the Express API on port 4000) or a full URL in production. */
export const API_URL = env.VITE_API_URL ?? "/api";
/** Start the pretend API (MSW) in the browser instead: VITE_API_MOCK=true, for working on the shop without the API. */
export const API_MOCK = env.VITE_API_MOCK === "true";
