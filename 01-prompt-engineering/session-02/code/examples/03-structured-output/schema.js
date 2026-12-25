import { z } from "zod";

// The shape we want back from the model, written once and used for both the prompt and validation.
export const ProductSchema = z.object({
  title: z.string().min(1),
  price: z.number().positive(),
  category: z.enum(["electronics", "clothing", "home", "other"]),
  tags: z.array(z.string()).max(5),
});

export const FORMAT_INSTRUCTIONS = `Return ONLY a JSON object, with no text before or after it, in exactly this format:
{
  "title": "string",
  "price": number,
  "category": "electronics" | "clothing" | "home" | "other",
  "tags": ["string"]  (at most 5)
}`;
