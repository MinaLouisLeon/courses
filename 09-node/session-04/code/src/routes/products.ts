// /api/products: anyone can read; only admins can change the catalogue (Session 3's router, with roles).
import { Router } from "express";
import type { SortOrder } from "mongoose";
import { HttpError } from "../middleware/errors.ts";
import { requireAuth, requireRole } from "../middleware/auth.ts";
import { validate } from "../middleware/validate.ts";
import { Product } from "../models/Product.ts";
import { idParams, productInput, productPatch, productQuery, type IdParams, type ProductQuery } from "../schemas.ts";

const SORTS: Record<ProductQuery["sort"], Record<string, SortOrder>> = {
  featured: { _id: 1 }, // the order they were added
  price: { price: 1 },
  "-price": { price: -1 },
  name: { name: 1 },
  newest: { createdAt: -1 },
};

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Turns the query string into a MongoDB filter: { category: /^audio$/i, price: { $gte: 500 }, … } */
export function toFilter(q: ProductQuery) {
  const filter: Record<string, unknown> = {};
  if (q.q) filter.$or = [{ name: new RegExp(escapeRegex(q.q), "i") }, { short: new RegExp(escapeRegex(q.q), "i") }];
  if (q.category) filter.category = new RegExp(`^${escapeRegex(q.category)}$`, "i");
  if (q.minPrice !== undefined || q.maxPrice !== undefined) {
    filter.price = { ...(q.minPrice !== undefined && { $gte: q.minPrice }), ...(q.maxPrice !== undefined && { $lte: q.maxPrice }) };
  }
  if (q.inStock !== undefined) filter.stock = q.inStock ? { $gt: 0 } : 0;
  return filter;
}

const notFound = (id: string) => new HttpError(404, `There's no product with the id "${id}".`);

export function productsRouter() {
  const router = Router();
  const admin = [requireAuth, requireRole("admin")]; // signed in, and an admin

  // READ many: filter, sort, skip and limit in the database; count for the header
  router.get("/", validate({ query: productQuery }), async (_req, res) => {
    const q = res.locals.query as ProductQuery;
    const filter = toFilter(q);
    const [items, total] = await Promise.all([
      Product.find(filter).sort(SORTS[q.sort]).skip((q.page - 1) * q.limit).limit(q.limit),
      Product.countDocuments(filter),
    ]);
    res.set("X-Total-Count", String(total)).json(items);
  });

  // READ one
  router.get("/:id", validate({ params: idParams }), async (req, res) => {
    const { id } = req.params as IdParams;
    const product = await Product.findOne({ slug: id });
    if (!product) throw notFound(id);
    res.json(product);
  });

  // CREATE: the schema validates; a duplicate slug is a MongoDB error 11000, which the error handler turns into 409
  router.post("/", ...admin, validate({ body: productInput }), async (req, res) => {
    const { id, ...fields } = req.body;
    const product = await Product.create({ slug: id, ...fields });
    res.status(201).location(`/api/products/${product.slug}`).json(product);
  });

  // UPDATE: findOneAndUpdate doesn't run validators unless you ask (runValidators), and returns the old document
  // unless you ask for the new one
  router.patch("/:id", ...admin, validate({ params: idParams, body: productPatch }), async (req, res) => {
    const { id } = req.params as IdParams;
    const product = await Product.findOne({ slug: id });
    if (!product) throw notFound(id);
    product.set(req.body); // load, change, save: every validator runs, including "was > price"
    await product.save();
    res.json(product);
  });

  // DELETE
  router.delete("/:id", ...admin, validate({ params: idParams }), async (req, res) => {
    const { id } = req.params as IdParams;
    const { deletedCount } = await Product.deleteOne({ slug: id });
    if (deletedCount === 0) throw notFound(id);
    res.sendStatus(204);
  });

  return router;
}

/** GET /api/categories: an aggregation pipeline, done by the database */
export async function categories() {
  const rows = await Product.aggregate<{ _id: string; count: number }>([
    { $group: { _id: "$category", count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);
  return rows.map((r) => ({ name: r._id, count: r.count }));
}
