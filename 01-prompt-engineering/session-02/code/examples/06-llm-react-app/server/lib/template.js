// Tiny prompt-template helper: fills {{placeholders}} and fails loudly if one is missing.

/** List the placeholder names in a template, in order, without duplicates. */
export function placeholders(template) {
  return [...new Set([...template.matchAll(/\{\{\s*(\w+)\s*\}\}/g)].map((m) => m[1]))];
}

/** Replace every {{name}} with values[name]. Throws if a value is missing or empty. */
export function fillTemplate(template, values = {}) {
  const missing = placeholders(template).filter((k) => values[k] === undefined || String(values[k]).trim() === "");
  if (missing.length) {
    const err = new Error(`Missing value for: ${missing.join(", ")}`);
    err.status = 400;
    throw err;
  }
  return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => String(values[k]).trim());
}
