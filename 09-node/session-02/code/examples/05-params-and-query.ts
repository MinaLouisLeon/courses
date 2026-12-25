// 05 · Route parameters and query strings, validated with zod:  npm run example 05
// Everything in a URL is a string, may be missing, and may be repeated. A schema turns it into data you can trust.
import express from "express";
import { z } from "zod";

const app = express();

// What req.params and req.query really contain
app.get("/raw/:id", (req, res) => res.json({ params: req.params, query: req.query }));
// /raw/7?tag=a&tag=b&page=2  →  { params: { id: "7" }, query: { tag: ["a", "b"], page: "2" } }

// A schema: types, conversions (coerce), limits, defaults and messages, in one place
const listQuery = z.object({
  q: z.string().trim().max(50).optional(),
  tag: z.union([z.string(), z.array(z.string())]).transform((t) => (Array.isArray(t) ? t : [t])).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  sort: z.enum(["price", "-price", "name"]).default("name"),
});

app.get("/api/products", (req, res) => {
  const result = listQuery.safeParse(req.query); // safeParse returns { success, data | error } instead of throwing
  if (!result.success) {
    res.status(400).json({ message: "Invalid query", fields: z.flattenError(result.error).fieldErrors });
    return;
  }
  res.json({ youAskedFor: result.data }); // page is a number, defaults are filled in, tag is always an array
});

// Parameters: validate the shape too, so a bad id gets 400 and a well-formed unknown one gets 404
const orderParams = z.object({ orderId: z.string().regex(/^SL-\d{4,}$/, "Order ids look like SL-1001") });
app.get("/api/orders/:orderId", (req, res) => {
  const result = orderParams.safeParse(req.params);
  if (!result.success) return void res.status(400).json({ message: result.error.issues[0]?.message });
  res.status(404).json({ message: `No order ${result.data.orderId} (there's no database yet)` });
});

app.listen(3105, () => console.log("http://localhost:3105/api/products?page=2&limit=5&tag=usb&tag=new"));
