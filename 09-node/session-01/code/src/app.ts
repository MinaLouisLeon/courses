// ShopLite's first API: the catalogue, read-only. createApp() builds the app without starting a server,
// so tests can send it requests (supertest) and server.ts can listen on a port.
import express from "express";
import type { Product } from "./products.ts";

export function createApp(products: readonly Product[]) {
  const app = express();

  // Is the server up? Hosting platforms and monitoring tools call this.
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", uptime: Math.round(process.uptime()) });
  });

  // GET /api/products            every product
  // GET /api/products?category=Audio
  app.get("/api/products", (req, res) => {
    const category = typeof req.query.category === "string" ? req.query.category : "";
    const list = category ? products.filter((p) => p.category.toLowerCase() === category.toLowerCase()) : products;
    res.json(list);
  });

  // GET /api/products/lamp       one product, or 404
  app.get("/api/products/:id", (req, res) => {
    const product = products.find((p) => p.id === req.params.id);
    if (!product) {
      res.status(404).json({ message: `There's no product with the id "${req.params.id}".` });
      return;
    }
    res.json(product);
  });

  // Anything else: a JSON 404 (Express's default is an HTML page)
  app.use((req, res) => {
    res.status(404).json({ message: `Cannot ${req.method} ${req.path}` });
  });

  return app;
}
