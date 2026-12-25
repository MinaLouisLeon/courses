// Pull a JSON object out of a model answer (it may be wrapped in ```json fences or have text around it).
export function parseJson(text) {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced ? fenced[1] : text;
  const start = raw.indexOf("{"), end = raw.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("No JSON object found in the answer");
  return JSON.parse(raw.slice(start, end + 1));
}
