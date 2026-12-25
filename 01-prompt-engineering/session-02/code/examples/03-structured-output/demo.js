// Validating model answers with zod. These are real kinds of answers models give.
import { ProductSchema, FORMAT_INSTRUCTIONS } from "./schema.js";
import { parseJson } from "./parse.js";

const answers = {
  "1. Clean JSON": `{"title":"Wireless mouse","price":350,"category":"electronics","tags":["mouse","wireless"]}`,
  "2. JSON in a code fence": "Here you go!\n```json\n{\"title\":\"Desk lamp\",\"price\":420,\"category\":\"home\",\"tags\":[]}\n```",
  "3. Price as a string": `{"title":"T-shirt","price":"199 EGP","category":"clothing","tags":["cotton"]}`,
  "4. Invented category": `{"title":"Mug","price":90,"category":"kitchen","tags":["mug"]}`,
  "5. Not JSON at all": "Sure! The product is a mouse that costs 350 pounds.",
};

console.log("Prompt ends with:\n" + FORMAT_INSTRUCTIONS + "\n");

for (const [label, text] of Object.entries(answers)) {
  try {
    const result = ProductSchema.safeParse(parseJson(text));
    if (result.success) console.log(`✓ ${label}:`, result.data);
    else console.log(`✗ ${label}:`, result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
  } catch (e) {
    console.log(`✗ ${label}: ${e.message}`);
  }
}

console.log("\nIn an app: on ✗, retry once and tell the model what was wrong (see 06-llm-react-app/server/lib/json.js).");
