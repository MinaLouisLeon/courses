// Ask for JSON, parse it, validate it with a zod schema, and retry once if it's invalid.
import { complete } from "./llm.js";

/** Remove ```json fences and text around the JSON object, then parse. */
export function parseJson(text) {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced ? fenced[1] : text;
  const start = raw.indexOf("{"), end = raw.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("No JSON object found in the answer");
  return JSON.parse(raw.slice(start, end + 1));
}

/**
 * @param {{ system?: string, user: string, schema: import("zod").ZodType, temperature?: number }} req
 * @returns {Promise<{ data: any, attempts: number, raw: string }>}
 */
export async function completeJson({ system, user, schema, temperature = 0 }) {
  let prompt = user;
  let lastError;
  for (let attempt = 1; attempt <= 2; attempt++) {
    const raw = await complete({ system, user: prompt, temperature });
    try {
      const result = schema.safeParse(parseJson(raw));
      if (result.success) return { data: result.data, attempts: attempt, raw };
      lastError = result.error.issues.map((i) => `${i.path.join(".") || "(root)"}: ${i.message}`).join("; ");
    } catch (e) {
      lastError = e.message;
    }
    // Retry once, telling the model exactly what was wrong.
    prompt = `${user}\n\nYour previous answer was not valid: ${lastError}\nReturn ONLY a valid JSON object that matches the format.`;
  }
  const err = new Error(`The model did not return valid JSON: ${lastError}`);
  err.status = 502;
  throw err;
}
