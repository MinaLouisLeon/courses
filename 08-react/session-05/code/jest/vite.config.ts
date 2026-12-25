import { defineConfig } from "vite";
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

// Vite serves the app (npm run dev). The tests run in Jest: see jest.config.js.
export default defineConfig({ plugins: [react(), devApi()] });
