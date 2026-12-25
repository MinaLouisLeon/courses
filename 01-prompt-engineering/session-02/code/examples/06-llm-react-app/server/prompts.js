// The prompt and the expected answer shape for the product description feature.
import { z } from "zod";
import { fillTemplate } from "./lib/template.js";

export const SYSTEM = "You write short, honest product copy for an online shop called ShopLite.";

export const DESCRIBE_TEMPLATE = `Write marketing copy for the product below.

Rules:
- Use only the facts given. Do not invent features, numbers or prices.
- Friendly tone. Speak to the customer as "you".
- description: at most 50 words.
- tagline: at most 8 words.
- keywords: 3 to 5 single words for search.

<product>{{name}}</product>
<facts>
{{facts}}
</facts>

Return ONLY a JSON object in exactly this format:
{ "tagline": "string", "description": "string", "keywords": ["string"] }`;

export const DescriptionSchema = z.object({
  tagline: z.string().min(3).max(80),
  description: z.string().min(20).max(500),
  keywords: z.array(z.string()).min(1).max(5),
});

export const describePrompt = (input) => fillTemplate(DESCRIBE_TEMPLATE, input);
