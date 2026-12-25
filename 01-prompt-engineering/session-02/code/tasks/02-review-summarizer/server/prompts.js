// TODO (Lab 2): write the prompt template and the schema for the review summariser.
// The rest of the app (server route, React UI) is already done.
import { z } from "zod";
import { fillTemplate } from "./lib/template.js";

export const SYSTEM = "You analyse customer reviews for an online shop.";

// TODO 1: Write the prompt template.
//  - Use the placeholders {{product}} and {{reviews}}.
//  - Put the reviews between <reviews> and </reviews> tags (the mock model looks for them).
//  - Rules: only use what the reviews say; summary at most 40 words; at most 3 pros and 3 cons.
//  - End with the exact JSON format, including the keys "summary", "pros", "cons", "sentiment".
//    sentiment must be one of: "positive", "mixed", "negative".
export const SUMMARIZE_TEMPLATE = `TODO`;

// TODO 2: Write the zod schema that matches your format.
//  summary: string · pros: array of strings (max 3) · cons: array of strings (max 3, can be empty)
//  sentiment: "positive" | "mixed" | "negative"
export const SummarySchema = z.object({
  // TODO
});

// Friendly errors until the TODOs are done (you can leave this in place).
export function summarizePrompt(input) {
  const todo = (msg) => Object.assign(new Error(msg), { status: 501 });
  if (SUMMARIZE_TEMPLATE.trim() === "TODO") throw todo("Lab TODO 1: write SUMMARIZE_TEMPLATE in server/prompts.js");
  if (!Object.keys(SummarySchema.shape).length) throw todo("Lab TODO 2: write SummarySchema in server/prompts.js");
  return fillTemplate(SUMMARIZE_TEMPLATE, input);
}
