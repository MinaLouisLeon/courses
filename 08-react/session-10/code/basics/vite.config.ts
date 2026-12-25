import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// npm run build:client bundles the browser code (hydration) for the SSR server example.
// Tests run in jsdom, except files that start with // @vitest-environment node
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist/client",
    rollupOptions: { input: "examples/client.tsx", output: { entryFileNames: "client.js" } },
  },
  test: {
    environment: "jsdom",
    exclude: ["**/node_modules/**", "**/dist/**"],
  },
});
