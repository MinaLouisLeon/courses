import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// One config for the app (npm run dev, npm run build) and for Vitest.
// Jest runs the same test files with its own config (jest.config.js) and Babel (babel.config.json).
export default defineConfig({
  plugins: [react()],
  css: {
    // Bootstrap 5.3's Sass still uses @import and colour functions that Dart Sass warns about
    preprocessorOptions: { scss: { quietDeps: true, silenceDeprecations: ["import", "global-builtin", "color-functions", "if-function"] } },
  },
  server: {
    // npm run dev: requests to /api go to the Express API (api/, port 4000). Same origin for the browser: no CORS.
    // In Docker (compose.dev.yaml) the API is another container, so the target comes from API_PROXY_TARGET
    proxy: { "/api": process.env.API_PROXY_TARGET ?? "http://localhost:4000" }, // in Docker: http://api:4000
  },
  build: {
    rolldownOptions: {
      output: {
        // React, Redux and the router change rarely: one "vendor" file the browser keeps cached between releases
        codeSplitting: { groups: [{ name: "vendor", test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-redux|@reduxjs|redux|immer|reselect|use-sync-external-store)[\\/]/ }] },
      },
    },
  },
  test: {
    globals: true, // describe, it, expect without imports: the same test files run in Jest
    environment: "jsdom",
    setupFiles: ["./test/setup.vitest.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    css: false,
    coverage: {
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/main.tsx", "src/mocks/browser.ts", "src/**/*.test.*"],
      reporter: ["text", "html", "lcov"],
      thresholds: { statements: 85, branches: 80, functions: 85, lines: 90 }, // CI fails below these (milestone 9)
    },
  },
});
