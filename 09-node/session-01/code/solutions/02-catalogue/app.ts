// Task 02, solution
import express from "express";
import products from "../../data/products.json" with { type: "json" };

export const app = express();

app.get("/api/products", (req, res) => {
  const { category, maxPrice } = req.query;
  let list = products;
  if (typeof category === "string" && category !== "") {
    list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  if (maxPrice !== undefined) {
    const max = Number(maxPrice);
    if (!Number.isFinite(max)) {
      res.status(400).json({ message: "maxPrice must be a number" });
      return;
    }
    list = list.filter((p) => p.price <= max);
  }
  res.json(list);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) {
    res.status(404).json({ message: `There's no product with the id "${req.params.id}".` });
    return;
  }
  res.json(product);
});

app.get("/api/categories", (_req, res) => {
  const counts = new Map<string, number>();
  for (const p of products) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  const list = [...counts].map(([name, count]) => ({ name, count })).toSorted((a, b) => a.name.localeCompare(b.name));
  res.json(list);
});
