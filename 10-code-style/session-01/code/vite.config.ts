import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  root: "examples", // npm run dev: the examples' playground (examples/index.html)
  test: {
    root: ".",
    globals: true,
    environment: "jsdom",
    setupFiles: ["test/setup.ts"],
    include: [
      "examples/**/*.test.{ts,tsx}",
      "tasks/**/*.test.{ts,tsx}",
      "solutions/**/*.test.{ts,tsx}",
    ],
  },
});
