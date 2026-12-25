// 04 · Routers and advanced routing:  npm run example 04
import express, { Router } from "express";

const products = [
  { id: "lamp", name: "Arc LED desk lamp" },
  { id: "hub", name: "7-in-1 USB-C hub" },
];
const reviews: Record<string, { stars: number; text: string }[]> = { lamp: [{ stars: 5, text: "Lovely warm light" }] };

// 1. A router per resource, in its own file in a real project (src/routes/products.ts)
const productsRouter = Router();

// router.param runs once for every route with :id in this router: load the product, or 404
productsRouter.param("id", (req, res, next, id: string) => {
  const product = products.find((p) => p.id === id);
  if (!product) {
    res.status(404).json({ message: `No product "${id}"` });
    return;
  }
  res.locals.product = product;
  next();
});

productsRouter.get("/", (_req, res) => res.json(products));
productsRouter
  .route("/:id") // one path, several methods
  .get((_req, res) => res.json(res.locals.product))
  .delete((_req, res) => res.sendStatus(204));

// 2. A nested router: /api/products/:id/reviews. mergeParams lets it see the parent's :id
const reviewsRouter = Router({ mergeParams: true });
reviewsRouter.get("/", (req, res) => res.json(reviews[(req.params as { id: string }).id] ?? []));
productsRouter.use("/:id/reviews", reviewsRouter);

// 3. Mount routers at paths, and version the API: /api/v1 now, /api/v2 when the format must change
const v1 = Router();
v1.use("/products", productsRouter);
v1.get("/status", (_req, res) => res.json({ version: 1 }));

const app = express();
app.use("/api/v1", v1);
app.use("/api", v1); // the unversioned path points at the current version

// 4. Express 5 path patterns
app.get("/docs/*splat", (req, res) => res.json({ page: req.params.splat })); // /docs/a/b → ["a", "b"]
app.get("/api/v1/reports{/:year}", (req, res) => res.json({ year: req.params.year ?? "this year" })); // optional

// 5. Case and trailing slashes: off by default (/API/products and /api/products/ also match)
app.listen(3104, () => console.log("http://localhost:3104/api/v1/products/lamp/reviews"));
