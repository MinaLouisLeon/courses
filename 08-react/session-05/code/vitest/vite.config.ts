import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
// A pretend API for npm run dev, so the app works in the browser without a server (Session 9 builds the real one).
import type { Plugin } from "vite";
import { PRODUCTS } from "./src/data/products.ts";

function devApi(): Plugin {
  let nextOrder = 2001;
  return {
    name: "shoplite-dev-api",
    configureServer(server) {
      server.middlewares.use("/api", (req, res) => {
        const send = (status: number, body: unknown) => {
          res.statusCode = status;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(body));
        };
        const url = req.url ?? "/";
        if (req.method === "GET" && url === "/products") return send(200, PRODUCTS);
        const coupon = url.match(/^\/coupons\/([^/?]+)/);
        if (req.method === "GET" && coupon) {
          const percent = ({ SAVE10: 10, EID20: 20 } as Record<string, number>)[decodeURIComponent(coupon[1]!)];
          return percent ? send(200, { code: decodeURIComponent(coupon[1]!), percent }) : send(404, { message: "Unknown coupon" });
        }
        if (req.method === "POST" && url === "/orders") return send(201, { orderId: `SL-${nextOrder++}` });
        send(404, { message: "Not found" });
      });
    },
  };
}

const mutant = process.env.MUTANT?.split("="); // set by npm run task, to swap in a file with a planted bug
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// One config for the app (npm run dev) and the tests (Vitest uses Vite's own pipeline: TypeScript, JSX, ESM)
export default defineConfig({
  plugins: [react(), devApi()],
  resolve: { alias: mutant ? [{ find: new RegExp(`^(.*/)?${escape(mutant[0]!)}$`), replacement: mutant[1]! }] : [] },
  test: {
    environment: "jsdom",
    setupFiles: ["./test/setup.ts"],
    exclude: ["**/node_modules/**", "**/mutants/**"],
    coverage: { include: ["src/**/*.{ts,tsx}"], exclude: ["src/main.tsx", "src/mocks/**"] },
  },
});
