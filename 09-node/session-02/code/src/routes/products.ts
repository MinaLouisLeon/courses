// /api/products: a Router is a mini app with its own middleware and routes, mounted at a path in app.ts.
import { Router } from "express";
import { HttpError } from "../middleware/errors.ts";
import { requireApiKey } from "../middleware/apiKey.ts";
import { validate } from "../middleware/validate.ts";
import { idParams, productInput, productPatch, productQuery, type IdParams, type ProductQuery } from "../schemas.ts";
import type { Store } from "../store.ts";

export function productsRouter(store: Store) {
  const router = Router();

  // GET /api/products?category=audio&sort=-price&page=1&limit=20
  router.get("/", validate({ query: productQuery }), (_req, res) => {
    const query = res.locals.query as ProductQuery;
    const { items, total } = store.list(query);
    // The body stays a plain list (what the React shop expects); the totals go in headers
    res.set("X-Total-Count", String(total));
    res.json(items);
  });

  router.get("/:id", validate({ params: idParams }), (req, res) => {
    const { id } = req.params as IdParams; // checked by validate()
    const product = store.get(id);
    if (!product) throw new HttpError(404, `There's no product with the id "${id}".`);
    res.json(product);
  });

  // Changing the catalogue needs the admin key: middleware on just these routes
  const admin = requireApiKey();

  router.post("/", admin, validate({ body: productInput }), (req, res) => {
    if (store.get(req.body.id)) throw new HttpError(409, `A product with the id "${req.body.id}" already exists.`, { id: "Choose another id." });
    const product = store.add(req.body);
    res.status(201).location(`/api/products/${product.id}`).json(product);
  });

  router.patch("/:id", admin, validate({ params: idParams, body: productPatch }), (req, res) => {
    const { id } = req.params as IdParams;
    const product = store.update(id, req.body);
    if (!product) throw new HttpError(404, `There's no product with the id "${id}".`);
    res.json(product);
  });

  router.delete("/:id", admin, validate({ params: idParams }), (req, res) => {
    const { id } = req.params as IdParams;
    if (!store.remove(id)) throw new HttpError(404, `There's no product with the id "${id}".`);
    res.sendStatus(204);
  });

  return router;
}
