// Turns the simple field list from the UI ("name: type" per line) into a zod schema and format instructions.
// Types: string, number, boolean, string[], or a list of options like  shipping|payment|other
import { z } from "zod";

export function parseFields(text = "") {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, type = "string"] = line.split(":").map((s) => s.trim());
      if (!/^\w+$/.test(name)) throw Object.assign(new Error(`Invalid field name: "${name}"`), { status: 400 });
      return { name, type };
    });
}

function zodFor(type) {
  if (type === "string") return z.string();
  if (type === "number") return z.number();
  if (type === "boolean") return z.boolean();
  if (type === "string[]") return z.array(z.string());
  if (type.includes("|")) return z.enum(type.split("|").map((s) => s.trim()));
  throw Object.assign(new Error(`Unknown field type: "${type}"`), { status: 400 });
}

export function buildSchema(fields) {
  if (!fields.length) throw Object.assign(new Error("JSON output needs at least one field"), { status: 400 });
  return z.object(Object.fromEntries(fields.map((f) => [f.name, zodFor(f.type)])));
}

const example = (type) =>
  type === "number" ? 0 : type === "boolean" ? true : type === "string[]" ? ["string"] : type.includes("|") ? type.split("|").join(" | ") : "string";

export function formatInstructions(fields) {
  const shape = Object.fromEntries(fields.map((f) => [f.name, example(f.type)]));
  return `Return ONLY a JSON object, with no text before or after it, in exactly this format:\n\`\`\`json\n${JSON.stringify(shape, null, 2)}\n\`\`\``;
}
