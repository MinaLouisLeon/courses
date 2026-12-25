// npm run dev:compiler: the same gallery, compiled with React Compiler (automatic memoization).
// Compare the render counts in the "Memoization" tab with npm run dev.
import { defineConfig } from "vitest/config";
import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
  cacheDir: "node_modules/.vite-compiler", // its own cache, so it can run next to npm run dev
});
