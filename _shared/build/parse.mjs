// Parses a session's content.md into { meta, markdown, slides } for one variant.
//
// content.md = YAML front matter + Markdown body. Inside the body:
//   ```slide            a slide (YAML) — goes to the deck; its notes become talking points in the PDF
//   ::: ar              Arabic note box (PDF only)
//   ::: deprecated T    Deprecated -> Modern box (PDF only)
//   @only jest ... @end content for one variant only (jest | vitest | ...)
// See _shared/README.md for the full format.

import fs from "node:fs";
import * as yaml from "js-yaml";

const FM = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

export function readSession(file) {
  const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(FM);
  if (!m) throw new Error(`${file}: missing YAML front matter (--- ... ---)`);
  const meta = yaml.load(m[1]) || {};
  return { meta, body: raw.slice(m[0].length) };
}

// Keep only the lines meant for `variant` (or all shared lines when variant is null).
function filterVariant(body, variant) {
  const out = [];
  let keep = true, depth = 0;
  for (const line of body.split("\n")) {
    const open = line.match(/^@only\s+([\w-]+)\s*$/);
    if (open) { if (depth) throw new Error("@only blocks cannot be nested"); depth = 1; keep = open[1] === variant; continue; }
    if (/^@end\s*$/.test(line)) { depth = 0; keep = true; continue; }
    if (keep) out.push(line);
  }
  if (depth) throw new Error("@only block without @end");
  return out.join("\n");
}

// How many real slides one slide block expands to.
export function slideSpan(s) {
  if ((s.type === "code" || s.type === "diagram") && Array.isArray(s.steps)) return s.steps.length;
  return 1;
}

export function parseSession(file, variant = null) {
  const { meta, body } = readSession(file);
  const text = filterVariant(body, variant);
  const slides = [];
  // Pull out ```slide blocks, leave a marker so the PDF can place talking points there.
  const markdown = text.replace(/^```slide[^\n]*\n([\s\S]*?)^```\s*$/gm, (_, src) => {
    let s;
    try { s = yaml.load(src); } catch (e) { throw new Error(`Bad YAML in slide block #${slides.length + 1}:\n${e.message}`); }
    if (!s || !s.type) throw new Error(`Slide block #${slides.length + 1} needs a "type"`);
    if (s.only && s.only !== variant) return "";
    slides.push(s);
    return `\n<!--SLIDE:${slides.length - 1}-->\n`;
  });

  // Auto slides: title first, then an agenda built from the section slides.
  const sections = slides.filter((s) => s.type === "section").map((s) => s.title);
  const auto = [{ type: "title", auto: true, title: meta.title, notes: meta.titleNotes }];
  if (meta.agenda !== false && sections.length) auto.push({ type: "agenda", auto: true, title: "Agenda", items: sections, notes: meta.agendaNotes });
  const all = [...auto, ...slides];

  // Real slide numbers (code/diagram steps expand into several slides).
  let n = 1;
  for (const s of all) { s._from = n; n += slideSpan(s); s._to = n - 1; }

  return { meta: { ...meta, variant }, markdown, slides: all, autoCount: auto.length };
}

export function variantsOf(file) {
  const { meta } = readSession(file);
  return Array.isArray(meta.variants) && meta.variants.length ? meta.variants : [null];
}
