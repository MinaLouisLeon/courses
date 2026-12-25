// What the API accepts (Session 2). zod checks the request's shape; Mongoose's schema checks the document's rules.
import { z } from "zod";

export const productQuery = z
  .object({
    q: z.string().trim().max(100).optional(),
    category: z.string().trim().optional(),
    minPrice: z.coerce.number().int().min(0).optional(),
    maxPrice: z.coerce.number().int().min(0).optional(),
    inStock: z.enum(["true", "false"]).transform((v) => v === "true").optional(),
    sort: z.enum(["featured", "price", "-price", "name", "newest"]).default("featured"),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(20),
  })
  .refine((q) => q.minPrice === undefined || q.maxPrice === undefined || q.minPrice <= q.maxPrice, {
    message: "minPrice can't be more than maxPrice",
    path: ["minPrice"],
  });
export type ProductQuery = z.infer<typeof productQuery>;

export const idParams = z.object({ id: z.string().regex(/^[a-z0-9-]+$/, "Use lowercase letters, digits and dashes") });
export type IdParams = z.infer<typeof idParams>;

// The body's shape only. Limits (min price, old price > price…) live in the Mongoose schema, in one place.
export const productInput = z.object({
  id: z.string(),
  name: z.string(),
  category: z.string(),
  price: z.number(),
  was: z.number().nullable().optional(),
  stock: z.number().optional(),
  short: z.string(),
  description: z.string().optional(),
  specs: z.record(z.string(), z.string()).optional(),
});
export const productPatch = productInput.omit({ id: true }).partial().strict();
