import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// One config for the examples gallery (npm run dev) and the tests (Vitest, in a fake browser called jsdom)
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    exclude: ["**/node_modules/**", "**/dist/**"],
    setupFiles: ["./src/test/setup.ts"],
  },
});
