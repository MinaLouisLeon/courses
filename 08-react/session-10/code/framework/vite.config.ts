import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [reactRouter()], // replaces @vitejs/plugin-react: builds a client AND a server bundle
});
