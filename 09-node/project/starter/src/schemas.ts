// What the API accepts. zod checks the request (Session 2); Mongoose checks the documents (Session 3).
import { isKnownCoupon } from "./lib/checkout.ts";
import { isGovernorate } from "./lib/delivery.ts";
import { isValidMobile } from "./lib/phone.ts";
import { ORDER_STATUSES } from "./models/Order.ts";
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

// ---- Accounts
export const registerInput = z.object({
  name: z.string().trim().min(2, "Enter your name").max(60),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address")), // clean first, then check
  password: z.string().min(8, "Use at least 8 characters").max(200),
});
export const loginInput = z.object({
  email: z.string().trim().toLowerCase().min(1, "Enter your email"),
  password: z.string().min(1, "Enter your password"),
});

// ---- Orders: the body the React checkout sends (milestone 6's OrderRequest), with its messages
export const orderInput = z.object({
  lines: z
    .array(z.object({ id: z.string().regex(/^[a-z0-9-]+$/), qty: z.number().int().min(1).max(5, "At most 5 of each product") }))
    .min(1, "Your cart is empty.")
    .max(20),
  customer: z.object({
    fullName: z.string().trim().min(3, "Enter your full name."),
    mobile: z.string().refine(isValidMobile, "Enter an Egyptian mobile number, for example 010 1234 5678."),
    email: z.email("Enter a valid email address, or leave it empty.").nullable().default(null),
  }),
  address: z.object({
    governorate: z.string().refine(isGovernorate, "Choose a governorate."),
    city: z.string().trim().min(1, "Enter your city or area."),
    street: z.string().trim().min(1, "Enter your street and building."),
  }),
  payment: z.enum(["card", "cod"], "Choose how you'll pay."),
  coupon: z
    .string()
    .trim()
    .default("")
    .refine((c) => c === "" || isKnownCoupon(c), "This coupon doesn't exist."),
});
export type OrderInput = z.infer<typeof orderInput>;

export const orderListQuery = z.object({
  status: z.enum(ORDER_STATUSES).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});
export const orderNumberParams = z.object({ id: z.string().regex(/^SL-\d{4,}$/, "Order numbers look like SL-1001") });
export const statusInput = z.object({ status: z.enum(ORDER_STATUSES) });

// ---- Contact messages
export const messageInput = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(80),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  topic: z.enum(["order", "product", "return", "other"]).default("other"),
  order: z.string().trim().default(""),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(1000),
});
