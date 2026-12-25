// npm run analyze: builds, then writes dist/stats.html, a map of what's inside each JavaScript chunk
import { defineConfig, mergeConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";
import base from "./vite.config.ts";

export default mergeConfig(base, defineConfig({
  plugins: [visualizer({ filename: "dist/stats.html", gzipSize: true, template: "treemap" })],
}));
