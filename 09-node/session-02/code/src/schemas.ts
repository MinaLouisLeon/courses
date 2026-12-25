// What the API accepts, as zod schemas. One place, so the routes, the tests and the docs (Session 4) agree.
import { z } from "zod";

const SORTS = ["featured", "price", "-price", "name"] as const;

/** GET /api/products?q=&category=&minPrice=&maxPrice=&inStock=&sort=&page=&limit= */
export const productQuery = z
  .object({
    q: z.string().trim().max(100).optional(),
    category: z.string().trim().optional(),
    // Query values are strings: coerce turns "900" into 900, and rejects "cheap"
    minPrice: z.coerce.number().int().min(0).optional(),
    maxPrice: z.coerce.number().int().min(0).optional(),
    inStock: z.enum(["true", "false"]).transform((v) => v === "true").optional(),
    sort: z.enum(SORTS).default("featured"),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(20),
  })
  .refine((q) => q.minPrice === undefined || q.maxPrice === undefined || q.minPrice <= q.maxPrice, {
    message: "minPrice can't be more than maxPrice",
    path: ["minPrice"],
  });
export type ProductQuery = z.infer<typeof productQuery>;

/** :id in /api/products/:id: lowercase letters, digits and dashes */
export const idParams = z.object({ id: z.string().regex(/^[a-z0-9-]+$/, "Use lowercase letters, digits and dashes") });
export type IdParams = z.infer<typeof idParams>;

/** The body of POST /api/products */
export const productInput = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, "Use lowercase letters, digits and dashes"),
  name: z.string().trim().min(3).max(80),
  category: z.string().trim().min(2),
  price: z.number().int().positive(),
  was: z.number().int().positive().nullable().default(null),
  stock: z.number().int().min(0).default(0),
  short: z.string().trim().min(3).max(120),
  description: z.string().trim().default(""),
  specs: z.record(z.string(), z.string()).default({}),
});
export type ProductInput = z.infer<typeof productInput>;

/** PATCH /api/products/:id: any of the fields except the id */
export const productPatch = productInput.omit({ id: true }).partial().strict();
