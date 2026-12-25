// The prompt and the expected answer shape for the review summariser.
import { z } from "zod";
import { fillTemplate } from "./lib/template.js";

export const SYSTEM = "You analyse customer reviews for an online shop.";

export const SUMMARIZE_TEMPLATE = `Summarise the customer reviews for the product below.

Rules:
- Use only what the reviews say. Do not add opinions or facts of your own.
- summary: one or two sentences, at most 40 words.
- pros: at most 3 short points that customers liked.
- cons: at most 3 short points that customers disliked. Use an empty list if there are none.
- sentiment: "positive" if almost all reviews are happy, "negative" if most are unhappy, otherwise "mixed".

<product>{{product}}</product>
<reviews>
{{reviews}}
</reviews>

Return ONLY a JSON object in exactly this format:
{ "summary": "string", "pros": ["string"], "cons": ["string"], "sentiment": "positive" | "mixed" | "negative" }`;

export const SummarySchema = z.object({
  summary: z.string().min(10).max(400),
  pros: z.array(z.string()).max(3),
  cons: z.array(z.string()).max(3),
  sentiment: z.enum(["positive", "mixed", "negative"]),
});

export const summarizePrompt = (input) => fillTemplate(SUMMARIZE_TEMPLATE, input);
