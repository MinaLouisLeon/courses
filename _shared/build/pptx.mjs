// Builds slides.pptx from parsed slide blocks.
// Every slide type places a few shapes with fixed "!!" names (orb, kicker, title, code, ...)
// so PowerPoint's Morph transition animates them from slide to slide.
import path from "node:path";
import fs from "node:fs";
import pptxgen from "pptxgenjs";
import { colors as K, slideFonts as F, canvas, schemeColors, THEME_NAME } from "../theme/tokens.mjs";
import { tokensForSlides } from "./highlight.mjs";
import { postProcess } from "./ooxml.mjs";

const W = canvas.w, H = canvas.h, M = canvas.margin;
const CODE_LH = 1.2; // code line height (x font size)
const CW = W - 2 * M; // content width

// ---------- text helpers ----------

// Inline markdown (**bold**, `code`) -> pptx runs
function inline(str, base = {}, { codeColor = K.accent } = {}) {
  const runs = [];
  const re = /(\*\*(?:[^*`]|`[^`]*`)+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g;
  let last = 0, m;
  const s = String(str ?? "");
  while ((m = re.exec(s))) {
    if (m.index > last) runs.push({ text: s.slice(last, m.index), options: { ...base } });
    const t = m[0];
    if (t.startsWith("**")) runs.push(...inline(t.slice(2, -2), { ...base, bold: true }, { codeColor }));
    else if (t.startsWith("*")) runs.push({ text: t.slice(1, -1), options: { ...base, italic: true } });
    else runs.push({ text: t.slice(1, -1), options: { ...base, fontFace: F.code, color: codeColor } });
    last = m.index + t.length;
  }
  if (last < s.length || !runs.length) runs.push({ text: s.slice(last), options: { ...base } });
  return runs;
}
const plain = (s) => String(s ?? "").replace(/\*|`/g, "");

// Rough wrap estimate for Calibri: ~0.5em average glyph width.
function estLines(text, wIn, pt, factor = 0.5) {
  const perLine = Math.max(8, Math.floor((wIn * 72) / (pt * factor)));
  return String(text).split("\n").reduce((n, l) => n + Math.max(1, Math.ceil(plain(l).length / perLine)), 0);
}
// Largest size in [min,max] at which the paragraphs fit the box.
function fit(paras, wIn, hIn, max, min, { lh = 1.25, gap = 0.5, indent = 0.35 } = {}) {
  for (let pt = max; pt > min; pt -= 1) {
    const lines = paras.reduce((n, p) => n + estLines(p, wIn - indent, pt), 0);
    const height = (lines * pt * lh + paras.length * pt * gap) / 72;
    if (height <= hIn) return pt;
  }
  return min;
}

// Bullet list -> runs. Items: "text" | ["sub", "sub"] (sub-bullets of the previous item)
function bulletRuns(items, pt, color, { bulletColor = K.accent, numbered = false } = {}) {
  const flat = [];
  for (const it of items || []) {
    if (Array.isArray(it)) it.forEach((s) => flat.push({ text: s, level: 1 }));
    else flat.push({ text: it, level: 0 });
  }
  const runs = [];
  flat.forEach((it, i) => {
    const size = it.level ? pt - 2 : pt;
    const para = {
      fontSize: size, color: it.level ? K.muted : color,
      bullet: numbered && !it.level ? { type: "number", color: bulletColor } : { code: it.level ? "2013" : "25CF", color: bulletColor },
      indentLevel: it.level, paraSpaceAfter: Math.round(size * 0.45),
    };
    const r = inline(it.text, para);
    r.slice(1).forEach((x) => delete x.options.bullet); // pptxgenjs starts a new paragraph at every run with a bullet
    r[r.length - 1].options.breakLine = i < flat.length - 1;
    runs.push(...r);
  });
  return { runs, count: flat.length, texts: flat.map((f) => f.text) };
}

function parseRanges(spec) {
  if (!spec) return [];
  return String(spec).split(",").map((p) => p.trim()).filter(Boolean).map((p) => {
    const [a, b] = p.split("-").map(Number);
    return [a, b || a];
  });
}

// ---------- shared pieces ----------

function orb(slide, x, y, d, color = K.accent) {
  slide.addShape("ellipse", { x, y, w: d, h: d, fill: { color }, line: { type: "none" }, objectName: "!!orb" });
}
function kicker(slide, text, dark = false, x = M, y = 0.3, w = 10) {
  slide.addText(text.toUpperCase(), { x, y, w, h: 0.32, fontSize: 11, bold: true, charSpacing: 2,
    color: dark ? K.teal : K.muted, margin: 0, isTextBox: true, objectName: "!!kicker" });
}
function title(slide, text, opts = {}) {
  slide.addText(inline(text), { x: M, y: 0.62, w: 11.3, h: 0.95, fontSize: 32, bold: true, color: K.ink,
    fontFace: F.head, valign: "top", margin: 0, isTextBox: true, fit: "shrink", objectName: "!!title", ...opts });
}
function chip(slide, text, x, y, fill, name, w) {
  const cw = w ?? Math.max(1.0, 0.25 + text.length * 0.12);
  slide.addShape("roundRect", { x, y, w: cw, h: 0.38, rectRadius: 0.19, fill: { color: fill }, line: { type: "none" }, objectName: name + "-bg" });
  slide.addText(text.toUpperCase(), { x, y, w: cw, h: 0.38, fontSize: 11, bold: true, charSpacing: 2, color: K.paper,
    align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: name });
  return cw;
}

// Dark code panel with syntax-highlighted code. Returns nothing; names are fixed by `prefix`.
async function codePanel(slide, { x, y, w, h, code, lang, file, highlight, size, prefix = "!!", morphNames = true }) {
  const nm = (n) => (morphNames ? `${prefix}${n}` : `${prefix}${n}`);
  slide.addShape("roundRect", { x, y, w, h, rectRadius: 0.12, fill: { color: K.code }, line: { type: "none" }, objectName: nm("panel") });
  // window dots + file name
  ["FF5F57", "FEBC2E", "28C840"].forEach((c, i) => slide.addShape("ellipse", { x: x + 0.25 + i * 0.22, y: y + 0.2, w: 0.13, h: 0.13, fill: { color: c }, line: { type: "none" }, objectName: nm(`dot${i}`) }));
  if (file) slide.addText(file, { x: x + 1.05, y: y + 0.12, w: w - 1.3, h: 0.3, fontSize: 11, color: K.mutedDark, fontFace: F.code, margin: 0, isTextBox: true, objectName: nm("file") });

  const lines = await tokensForSlides(code, lang);
  const pt = size ?? codeSize([code], w, h);
  const lh = pt * CODE_LH;
  const top = y + 0.55, left = x + 0.3;
  parseRanges(highlight).forEach(([a, b], i) => {
    slide.addShape("rect", { x: x + 0.12, y: top + ((a - 1) * lh) / 72 - 0.02, w: w - 0.24, h: ((b - a + 1) * lh) / 72 + 0.04,
      fill: { color: K.accent, transparency: 78 }, line: { type: "none" }, objectName: nm(`hl${i}`) });
  });
  const runs = [];
  lines.forEach((toks, i) => {
    const base = { fontFace: F.code, fontSize: pt, lineSpacing: lh, paraSpaceAfter: 0, paraSpaceBefore: 0 };
    const r = toks.length ? toks.map((t) => ({ text: t.text, options: { ...base, color: t.color, bold: t.bold, italic: t.italic } }))
      : [{ text: " ", options: { ...base, color: "E1E4E8" } }];
    r[r.length - 1].options.breakLine = i < lines.length - 1;
    runs.push(...r);
  });
  slide.addText(runs, { x: left, y: top, w: w - 0.5, h: h - 0.7, valign: "top", margin: 0, isTextBox: true, objectName: nm("code") });
}
function codeSize(codes, w, h, max = 18, min = 10) {
  const lines = Math.max(...codes.map((c) => c.replace(/\n$/, "").split("\n").length));
  const longest = Math.max(...codes.flatMap((c) => c.split("\n").map((l) => l.replace(/\t/g, "  ").length)));
  const byH = Math.floor(((h - 0.8) * 72) / (lines * CODE_LH));
  const byW = Math.floor(((w - 0.6) * 72) / (Math.max(longest, 20) * 0.55));
  return Math.max(min, Math.min(max, byH, byW));
}

// ---------- slide types ----------
// Each builder: async (pres, s, ctx) -> array of { slide, clicks, transition }

const T = {};

T.title = async (pres, s, ctx) => {
  const { meta } = ctx;
  const slide = ctx.add("DARK");
  orb(slide, 8.3, 0.75, 6.0);
  slide.addText(meta.glyph || "</>", { x: 8.3, y: 0.75, w: 6.0, h: 6.0, fontSize: 120, bold: true, color: K.paper, fontFace: F.code,
    align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "!!glyph" });
  kicker(slide, `${meta.track} · Course ${meta.courseNo} · Session ${meta.session}`, true, 0.7, 1.55, 7.4);
  const th = Math.min(2.6, (estLines(meta.title, 7.3, 46, 0.52) * 46 * 1.1) / 72 + 0.15);
  slide.addText(inline(meta.title), { x: 0.7, y: 2.0, w: 7.3, h: th, fontSize: 46, bold: true, color: K.paper, fontFace: F.head,
    valign: "top", margin: 0, isTextBox: true, fit: "shrink", objectName: "!!title" });
  if (meta.subtitle) slide.addText(inline(meta.subtitle), { x: 0.7, y: 2.0 + th + 0.25, w: 7.0, h: 1.2, fontSize: 20, color: K.mutedDark,
    valign: "top", margin: 0, isTextBox: true, objectName: "!!sub" });
  slide.addText(meta.course + (meta.variant ? ` · ${meta.variant[0].toUpperCase()}${meta.variant.slice(1)} version` : ""), { x: 0.7, y: 6.55, w: 7, h: 0.35, fontSize: 13, color: K.mutedDark, margin: 0, isTextBox: true, objectName: "course" });
  return [{ slide, clicks: [] }];
};

T.agenda = async (pres, s, ctx) => {
  const slide = ctx.add("LIGHT");
  orb(slide, 11.1, -1.1, 3.2);
  kicker(slide, ctx.kicker());
  title(slide, s.title || "Agenda");
  const items = s.items || [];
  const cols = items.length > 6 ? 2 : 1;
  const per = Math.ceil(items.length / cols);
  const rowH = Math.min(1.05, 4.9 / per);
  const colW = cols === 2 ? 5.9 : 10.5;
  const clicks = [];
  items.forEach((it, i) => {
    const c = Math.floor(i / per), r = i % per;
    const x = M + c * 6.2, y = 1.95 + r * rowH;
    const d = Math.min(0.66, rowH - 0.18), big = per <= 5;
    slide.addShape("ellipse", { x, y, w: d, h: d, fill: { color: K.accent }, line: { type: "none" }, objectName: `ag-n${i}` });
    slide.addText(String(i + 1).padStart(2, "0"), { x, y, w: d, h: d, fontSize: big ? 16 : 13, bold: true, color: K.paper, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: `ag-t${i}` });
    slide.addText(inline(it), { x: x + d + 0.3, y, w: colW - d - 0.3, h: d, fontSize: big ? 26 : 20, color: K.ink, valign: "middle", margin: 0, isTextBox: true, fit: "shrink", objectName: `ag-x${i}` });
    clicks.push([{ name: `ag-n${i}` }, { name: `ag-t${i}` }, { name: `ag-x${i}` }]);
  });
  return [{ slide, clicks: s.build === false ? [] : clicks }];
};

T.section = async (pres, s, ctx) => {
  const slide = ctx.add("DARK");
  orb(slide, 0.85, 1.4, 4.7);
  slide.addText(String(s.number ?? ctx.sectionNo).padStart(2, "0"), { x: 0.85, y: 1.4, w: 4.7, h: 4.7, fontSize: 120, bold: true, color: K.paper,
    align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "!!secnum" });
  kicker(slide, ctx.kicker(), true, 6.1, 2.0, 6.6);
  slide.addText(inline(s.title), { x: 6.1, y: 2.45, w: 6.6, h: 2.6, fontSize: 44, bold: true, color: K.paper, fontFace: F.head,
    valign: "top", margin: 0, isTextBox: true, fit: "shrink", objectName: "!!title" });
  const th = Math.max(0.8, (estLines(s.title, 6.6, 44, 0.52) * 44 * 1.12) / 72);
  if (s.subtitle) slide.addText(inline(s.subtitle), { x: 6.1, y: 2.45 + th + 0.2, w: 6.4, h: 1.3, fontSize: 20, color: K.mutedDark, valign: "top", margin: 0, isTextBox: true, objectName: "!!sub" });
  return [{ slide, clicks: [] }];
};

T.bullets = async (pres, s, ctx) => {
  const slide = ctx.add("LIGHT");
  orb(slide, 12.3, -0.6, 1.6);
  kicker(slide, ctx.kicker());
  title(slide, s.title);
  const hasVis = !!s.visual;
  const w = hasVis ? 6.6 : CW;
  let y = 1.8;
  if (s.lead) {
    const lpt = 20, lh = Math.max(0.5, (estLines(s.lead, w, lpt) * lpt * 1.25) / 72 + 0.1);
    slide.addText(inline(s.lead, { fontSize: lpt, color: K.muted }), { x: M, y, w, h: lh, valign: "top", margin: 0, isTextBox: true, objectName: "!!lead" });
    y += lh + 0.2;
  }
  const boxH = 6.85 - y;
  const { texts } = bulletRuns(s.items, 20, K.ink);
  const pt = fit(texts, w, boxH, 22, 14);
  const { runs } = bulletRuns(s.items, pt, K.ink, { numbered: s.numbered });
  slide.addText(runs, { x: M, y, w, h: boxH, valign: "top", margin: 0, isTextBox: true, objectName: "!!body" });
  if (hasVis) await visual(slide, s.visual, { x: 7.65, y: 1.8, w: 5.1, h: 5.05 }, ctx);
  return [{ slide, clicks: s.build === false ? [] : [[{ name: "!!body", byPara: true }]] }];
};

// Right-hand visual for bullets slides
async function visual(slide, v, box, ctx) {
  if (v.code) {
    await codePanel(slide, { ...box, code: v.code, lang: v.lang, file: v.file, highlight: v.highlight, prefix: "v-" });
  } else if (v.image) {
    const p = path.resolve(ctx.dir, v.image);
    slide.addImage({ path: p, ...box, sizing: { type: "contain", w: box.w, h: box.h }, objectName: "v-img", altText: v.alt || "" });
  } else {
    slide.addShape("roundRect", { ...box, rectRadius: 0.15, fill: { color: K.mist }, line: { type: "none" }, objectName: "v-card" });
    slide.addText(inline(v.callout ?? "", { color: K.accent }), { x: box.x + 0.3, y: box.y + 0.5, w: box.w - 0.6, h: box.h * 0.5, fontSize: v.size || 54, bold: true,
      fontFace: v.mono ? F.code : F.head, align: "center", valign: "middle", margin: 0, isTextBox: true, fit: "shrink", objectName: "v-big" });
    if (v.caption) slide.addText(inline(v.caption), { x: box.x + 0.4, y: box.y + box.h * 0.6, w: box.w - 0.8, h: box.h * 0.35, fontSize: 16, color: K.muted,
      align: "center", valign: "top", margin: 0, isTextBox: true, objectName: "v-cap" });
  }
}

T.cards = async (pres, s, ctx) => {
  const slide = ctx.add("LIGHT");
  orb(slide, -0.6, 6.55, 1.5);
  kicker(slide, ctx.kicker());
  title(slide, s.title);
  const cards = s.cards || [];
  const n = cards.length, gap = 0.3;
  const cw = (CW - gap * (n - 1)) / n;
  const y = s.lead ? 2.45 : 1.95, h = 6.75 - y;
  if (s.lead) slide.addText(inline(s.lead, { fontSize: 20, color: K.muted }), { x: M, y: 1.75, w: CW, h: 0.5, margin: 0, isTextBox: true, objectName: "!!lead" });
  const bodyPt = Math.min(...cards.map((c) => fit([c.text || ""], cw - 0.6, h - 2.1, 18, 13, { indent: 0 })));
  const clicks = [];
  cards.forEach((c, i) => {
    const x = M + i * (cw + gap);
    slide.addShape("roundRect", { x, y, w: cw, h, rectRadius: 0.15, fill: { color: K.mist }, line: { type: "none" }, objectName: `cd${i}-bg` });
    slide.addShape("ellipse", { x: x + 0.3, y: y + 0.3, w: 0.62, h: 0.62, fill: { color: c.color === "teal" ? K.teal : c.color === "danger" ? K.danger : K.accent }, line: { type: "none" }, objectName: `cd${i}-chip` });
    slide.addText(String(c.icon ?? i + 1), { x: x + 0.3, y: y + 0.3, w: 0.62, h: 0.62, fontSize: c.icon ? 16 : 18, bold: true, color: K.paper, fontFace: c.icon ? F.code : F.head,
      align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: `cd${i}-n` });
    slide.addText(inline(c.title), { x: x + 0.3, y: y + 1.12, w: cw - 0.6, h: 0.7, fontSize: 20, bold: true, color: K.ink, valign: "top", margin: 0, isTextBox: true, fit: "shrink", objectName: `cd${i}-h` });
    slide.addText(inline(c.text || "", { fontSize: bodyPt, color: K.muted }, { codeColor: K.ink }), { x: x + 0.3, y: y + 1.85, w: cw - 0.6, h: h - 2.1, valign: "top", margin: 0, isTextBox: true, objectName: `cd${i}-b` });
    clicks.push(["bg", "chip", "n", "h", "b"].map((p) => ({ name: `cd${i}-${p}` })));
  });
  return [{ slide, clicks: s.build === false ? [] : clicks }];
};

T.code = async (pres, s, ctx) => {
  const steps = s.steps || [{ code: s.code, highlight: s.highlight, caption: s.caption, notes: s.notes }];
  const codes = steps.map((st) => st.code || "");
  const longest = Math.max(...codes.flatMap((c) => c.split("\n").map((l) => l.length)));
  // Long lines -> "wide" layout: full-width code, caption underneath.
  const wide = s.layout ? s.layout === "wide" : longest > 58;
  const panel = wide ? { x: M, y: 1.65, w: CW, h: 4.75 } : { x: M, y: 1.75, w: 8.55, h: 5.1 };
  const size = s.size || codeSize(codes, panel.w, panel.h);
  const maxLines = Math.max(...codes.map((c) => c.replace(/\n$/, "").split("\n").length));
  panel.h = Math.max(wide ? 1.6 : 2.4, Math.min(panel.h, 0.95 + (maxLines * size * CODE_LH) / 72)); // fit the longest step
  const out = [];
  for (let i = 0; i < steps.length; i++) {
    const st = steps[i];
    const slide = ctx.add("LIGHT", st.notes ?? (i === 0 ? s.notes : undefined));
    orb(slide, 12.55, -0.45, 1.3);
    kicker(slide, ctx.kicker());
    title(slide, st.title || s.title);
    await codePanel(slide, { ...panel, code: st.code || "", lang: st.lang || s.lang, file: st.file || s.file, highlight: st.highlight, size });
    const stepTxt = steps.length > 1 ? `STEP ${i + 1} / ${steps.length}` : null;
    if (wide) {
      const cy = panel.y + panel.h + 0.25;
      if (stepTxt) slide.addText(stepTxt, { x: M, y: cy, w: 1.6, h: 0.35, fontSize: 11, bold: true, charSpacing: 2, color: K.accent, valign: "middle", margin: 0, isTextBox: true, objectName: "!!step" });
      if (st.caption) slide.addText(inline(st.caption, { fontSize: 20, color: K.ink }, { codeColor: K.accent }),
        { x: M + (stepTxt ? 1.7 : 0), y: cy - 0.05, w: CW - (stepTxt ? 1.7 : 0), h: Math.max(0.6, 6.95 - cy), valign: "top", margin: 0, isTextBox: true, fit: "shrink", objectName: "!!caption" });
    } else {
      const cx = 9.5, cw = W - M - cx;
      if (stepTxt) slide.addText(stepTxt, { x: cx, y: 1.8, w: cw, h: 0.3, fontSize: 11, bold: true, charSpacing: 2, color: K.accent, margin: 0, isTextBox: true, objectName: "!!step" });
      if (st.caption) slide.addText(inline(st.caption, { fontSize: fit([st.caption], cw, 4.4, 20, 14, { indent: 0 }), color: K.ink }, { codeColor: K.accent }),
        { x: cx, y: 2.25, w: cw, h: 4.55, valign: "top", margin: 0, isTextBox: true, objectName: "!!caption" });
    }
    out.push({ slide, clicks: [], transition: i > 0 ? { type: "morph", option: "byWord" } : undefined });
  }
  return out;
};

const NODE_STYLE = {
  accent: { fill: K.accent, text: K.paper }, teal: { fill: K.teal, text: K.paper }, ink: { fill: K.ink, text: K.paper },
  danger: { fill: K.danger, text: K.paper }, mist: { fill: K.mist, text: K.ink, line: K.line }, outline: { fill: K.paper, text: K.ink, line: K.accent },
};
T.diagram = async (pres, s, ctx) => {
  // Centre the union of every step's nodes inside the diagram area, so positions stay fixed across steps (Morph).
  const all = s.steps.flatMap((st) => st.nodes || []);
  const minX = Math.min(...all.map((n) => n.x)), maxX = Math.max(...all.map((n) => n.x + (n.w ?? 2.6)));
  const minY = Math.min(...all.map((n) => n.y)), maxY = Math.max(...all.map((n) => n.y + (n.h ?? 0.9)));
  const area = { x: M, y: 1.75, w: CW, h: 4.5 };
  const ox = area.x + (area.w - (maxX - minX)) / 2 - minX, oy = area.y + (area.h - (maxY - minY)) / 2 - minY;
  const out = [];
  for (let i = 0; i < s.steps.length; i++) {
    const st = s.steps[i];
    const slide = ctx.add("LIGHT", st.notes ?? (i === 0 ? s.notes : undefined));
    orb(slide, -0.55, 6.6, 1.4);
    kicker(slide, ctx.kicker());
    title(slide, st.title || s.title);
    const nodes = new Map();
    for (const n of st.nodes || []) {
      const g = { x: ox + n.x, y: oy + n.y, w: n.w ?? 2.6, h: n.h ?? 0.9 };
      nodes.set(n.id, g);
      const sty = NODE_STYLE[n.style || "mist"];
      slide.addShape(n.shape === "ellipse" ? "ellipse" : "roundRect", { ...g, rectRadius: 0.12, fill: { color: sty.fill },
        line: sty.line ? { color: sty.line, width: 1.5 } : { type: "none" }, objectName: `!!n-${n.id}` });
      slide.addText(inline(n.label, {}, { codeColor: sty.text }), { ...g, fontSize: n.size || 16, bold: true, color: sty.text, align: "center", valign: "middle",
        margin: 0.05, isTextBox: true, fit: "shrink", objectName: `!!nt-${n.id}` });
    }
    for (const e of st.edges || []) {
      const [a, b, label] = e;
      const A = nodes.get(a), B = nodes.get(b);
      if (!A || !B) throw new Error(`diagram "${s.title}" step ${i + 1}: edge ${a}->${b} refers to a missing node`);
      const ca = { x: A.x + A.w / 2, y: A.y + A.h / 2 }, cb = { x: B.x + B.w / 2, y: B.y + B.h / 2 };
      const dx = cb.x - ca.x, dy = cb.y - ca.y;
      const clip = (R) => Math.min(Math.abs(dx) > 1e-6 ? R.w / 2 / Math.abs(dx) : Infinity, Math.abs(dy) > 1e-6 ? R.h / 2 / Math.abs(dy) : Infinity);
      const ta = clip(A) + 0.04 / Math.hypot(dx, dy), tb = clip(B) + 0.06 / Math.hypot(dx, dy);
      const sx = ca.x + dx * ta, sy = ca.y + dy * ta, ex = cb.x - dx * tb, ey = cb.y - dy * tb;
      slide.addShape("line", { x: Math.min(sx, ex), y: Math.min(sy, ey), w: Math.abs(ex - sx), h: Math.abs(ey - sy), flipH: ex < sx, flipV: ey < sy,
        line: { color: K.muted, width: 2, endArrowType: "triangle" }, objectName: `!!e-${a}-${b}` });
      if (label) {
        const vertical = Math.abs(dx) < Math.abs(dy) * 0.5;
        const pos = vertical
          ? { x: (sx + ex) / 2 + 0.12, y: (sy + ey) / 2 - 0.15, w: 2.2, h: 0.3, align: "left" }
          : { x: (sx + ex) / 2 - 1.1, y: (sy + ey) / 2 - 0.38, w: 2.2, h: 0.3, align: "center" };
        slide.addText(label, { ...pos, fontSize: 12, italic: true, color: K.muted, margin: 0, isTextBox: true, objectName: `!!el-${a}-${b}` });
      }
    }
    if (st.caption) slide.addText(inline(st.caption, { fontSize: 18, color: K.ink }), { x: 1.4, y: 6.45, w: 11.3, h: 0.6, valign: "middle", margin: 0, isTextBox: true, objectName: "!!dcap" });
    out.push({ slide, clicks: [], transition: i > 0 ? { type: "morph", option: "byObject" } : undefined });
  }
  return out;
};

T.compare = async (pres, s, ctx) => {
  const slide = ctx.add("LIGHT");
  orb(slide, 12.45, -0.5, 1.2);
  kicker(slide, ctx.kicker());
  title(slide, s.title);
  const cols = [s.left, s.right];
  const defaults = [{ label: "Legacy", color: "danger" }, { label: "Modern", color: "teal" }];
  const gap = 0.35, cw = (CW - gap) / 2, y = 1.75, h = 5.2;
  const clicks = [];
  for (let i = 0; i < 2; i++) {
    const c = { ...defaults[i], ...cols[i] };
    const x = M + i * (cw + gap), p = `cmp${i}`;
    const col = c.color === "teal" ? K.teal : c.color === "danger" ? K.danger : K.accent;
    slide.addShape("roundRect", { x, y, w: cw, h, rectRadius: 0.15, fill: { color: K.mist }, line: { type: "none" }, objectName: `${p}-bg` });
    chip(slide, c.label, x + 0.3, y + 0.3, col, `${p}-chip`);
    const names = [`${p}-bg`, `${p}-chip-bg`, `${p}-chip`];
    let by = y + 0.85;
    if (c.title) {
      slide.addText(inline(c.title), { x: x + 0.3, y: by, w: cw - 0.6, h: 0.55, fontSize: 20, bold: true, color: K.ink, margin: 0, isTextBox: true, fit: "shrink", objectName: `${p}-h` });
      names.push(`${p}-h`); by += 0.65;
    }
    if (c.code) {
      await codePanel(slide, { x: x + 0.25, y: by, w: cw - 0.5, h: y + h - by - 0.25, code: c.code, lang: c.lang || s.lang, file: c.file, size: s.size, prefix: `${p}-c-` });
      names.push(`${p}-c-panel`, `${p}-c-dot0`, `${p}-c-dot1`, `${p}-c-dot2`, `${p}-c-code`); if (c.file) names.push(`${p}-c-file`);
    } else {
      const bh = y + h - by - 0.25;
      const { texts } = bulletRuns(c.items, 18, K.ink);
      const pt = fit(texts, cw - 0.6, bh, 18, 13);
      slide.addText(bulletRuns(c.items, pt, K.ink, { bulletColor: col }).runs, { x: x + 0.3, y: by, w: cw - 0.6, h: bh, valign: "top", margin: 0, isTextBox: true, objectName: `${p}-b` });
      names.push(`${p}-b`);
    }
    clicks.push(names.map((name) => ({ name })));
  }
  return [{ slide, clicks: s.build === false ? [] : clicks, bullets: { "cmp0-b": K.danger, "cmp1-b": K.teal, ...Object.fromEntries(cols.map((c, i) => [`cmp${i}-b`, c?.color === "teal" ? K.teal : c?.color === "danger" ? K.danger : c?.color === "accent" ? K.accent : i ? K.teal : K.danger])) } }];
};

T.demo = async (pres, s, ctx) => {
  const slide = ctx.add("LIGHT");
  orb(slide, 12.3, -0.6, 1.6);
  kicker(slide, ctx.kicker());
  const lw = chip(slide, s.label || "Live demo", M, 0.72, K.accent, "demo-chip");
  title(slide, s.title, { x: M + lw + 0.2, w: 11.3 - lw - 0.2 });
  const hasTerm = !!s.terminal;
  const w = hasTerm ? 6.0 : CW;
  const pt = fit(s.steps || [], w, 4.9, 20, 14);
  slide.addText(bulletRuns(s.steps, pt, K.ink, { numbered: true }).runs, { x: M, y: 1.85, w, h: 4.95, valign: "top", margin: 0, isTextBox: true, objectName: "!!body" });
  if (hasTerm) await codePanel(slide, { x: 6.95, y: 1.85, w: W - M - 6.95, h: 4.95, code: s.terminal, lang: s.lang || "bash", file: s.file || "Terminal", prefix: "t-" });
  return [{ slide, clicks: [[{ name: "!!body", byPara: true }]] }];
};

T.lab = async (pres, s, ctx) => {
  const slide = ctx.add("LIGHT");
  orb(slide, 12.3, -0.6, 1.6, K.teal);
  kicker(slide, ctx.kicker());
  const lw = chip(slide, s.label || "Lab", M, 0.72, K.teal, "lab-chip", s.label ? undefined : 0.9);
  title(slide, s.title, { x: M + lw + 0.2, w: 11.3 - lw - 0.2 });
  let y = 1.8;
  if (s.goal) {
    const gh = Math.max(0.5, (estLines(s.goal, 7.0, 19) * 19 * 1.25) / 72 + 0.1);
    slide.addText(inline(s.goal, { fontSize: 19, color: K.muted }), { x: M, y, w: 7.0, h: gh, valign: "top", margin: 0, isTextBox: true, objectName: "!!lead" });
    y += gh + 0.2;
  }
  const pt = fit(s.tasks || [], 7.0, 6.85 - y, 19, 13);
  slide.addText(bulletRuns(s.tasks, pt, K.ink, { numbered: true, bulletColor: K.teal }).runs, { x: M, y, w: 7.0, h: 6.85 - y, valign: "top", margin: 0, isTextBox: true, objectName: "!!body" });
  // side card
  const cx = 8.0, cw = W - M - cx;
  slide.addShape("roundRect", { x: cx, y: 1.8, w: cw, h: 5.05, rectRadius: 0.15, fill: { color: K.tealSoft }, line: { type: "none" }, objectName: "lab-card" });
  const side = [];
  if (s.starter) side.push({ text: "STARTER", options: { fontSize: 11, bold: true, charSpacing: 2, color: K.teal, breakLine: true } },
    { text: s.starter, options: { fontSize: 14, fontFace: F.code, color: K.ink, breakLine: true, paraSpaceAfter: 14 } });
  if (s.done?.length) {
    side.push({ text: "DONE WHEN", options: { fontSize: 11, bold: true, charSpacing: 2, color: K.teal, breakLine: true } });
    s.done.forEach((d, i) => { const r = inline(d, { fontSize: 15, color: K.ink, bullet: { code: "2713", color: K.teal }, paraSpaceAfter: 6 }); r.slice(1).forEach((x) => delete x.options.bullet); r[r.length - 1].options.breakLine = i < s.done.length - 1; side.push(...r); });
  }
  if (side.length) slide.addText(side, { x: cx + 0.3, y: 2.1, w: cw - 0.6, h: 4.5, valign: "top", margin: 0, isTextBox: true, objectName: "lab-side" });
  return [{ slide, clicks: [[{ name: "!!body", byPara: true }]], bullets: { "!!body": K.teal, "lab-side": K.teal } }];
};

T.quiz = async (pres, s, ctx) => {
  const slide = ctx.add("LIGHT");
  orb(slide, -0.6, 6.55, 1.5);
  kicker(slide, ctx.kicker());
  title(slide, s.title || "Quick check");
  slide.addText(inline(s.question, { fontSize: 24, color: K.ink }, { codeColor: K.accent }), { x: M, y: 1.65, w: CW, h: 1.0, valign: "middle", margin: 0, isTextBox: true, fit: "shrink", objectName: "!!lead" });
  const opts = s.options || [];
  const gap = 0.3, cw = (CW - gap) / 2, ch = 1.2, y0 = 2.95;
  const clicks = [];
  const okNames = [];
  opts.forEach((o, i) => {
    const x = M + (i % 2) * (cw + gap), y = y0 + Math.floor(i / 2) * (ch + gap);
    const L = "ABCD"[i];
    const ok = i === s.answer;
    const draw = (sfx, fill, lineCol, letterFill) => {
      slide.addShape("roundRect", { x, y, w: cw, h: ch, rectRadius: 0.12, fill: { color: fill }, line: lineCol ? { color: lineCol, width: 2 } : { type: "none" }, objectName: `q${i}${sfx}-bg` });
      slide.addShape("ellipse", { x: x + 0.25, y: y + (ch - 0.55) / 2, w: 0.55, h: 0.55, fill: { color: letterFill }, line: { type: "none" }, objectName: `q${i}${sfx}-c` });
      slide.addText(L, { x: x + 0.25, y: y + (ch - 0.55) / 2, w: 0.55, h: 0.55, fontSize: 16, bold: true, color: K.paper, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: `q${i}${sfx}-l` });
      slide.addText(inline(o, { fontSize: 17, color: K.ink }, { codeColor: K.accent }), { x: x + 1.0, y, w: cw - 1.2, h: ch, valign: "middle", margin: 0, isTextBox: true, fit: "shrink", objectName: `q${i}${sfx}-t` });
    };
    draw("", K.mist, null, K.ink);
    if (ok) { draw("ok", K.tealSoft, K.teal, K.teal); okNames.push(...["bg", "c", "l", "t"].map((p) => ({ name: `q${i}ok-${p}` }))); }
  });
  const reveal = [...okNames];
  if (s.explain) {
    slide.addText(inline(s.explain, { fontSize: 17, color: K.muted }, { codeColor: K.accent }), { x: 1.4, y: 6.15, w: 11.3, h: 0.75, valign: "middle", margin: 0, isTextBox: true, fit: "shrink", objectName: "q-exp" });
    reveal.push({ name: "q-exp" });
  }
  if (reveal.length) clicks.push(reveal);
  return [{ slide, clicks }];
};

T.statement = async (pres, s, ctx) => {
  const slide = ctx.add("LIGHT");
  orb(slide, 8.9, 1.15, 5.2);
  if (s.big) slide.addText(s.big, { x: 8.9, y: 1.15, w: 5.2, h: 5.2, fontSize: 80, bold: true, color: K.paper, fontFace: s.mono ? F.code : F.head,
    align: "center", valign: "middle", margin: 0, isTextBox: true, fit: "shrink", objectName: "!!glyph" });
  kicker(slide, ctx.kicker());
  slide.addText(inline(s.text, { color: K.ink }, { codeColor: K.accent }), { x: M, y: 1.9, w: 7.6, h: 3.2, fontSize: 36, bold: true, fontFace: F.head,
    valign: "middle", margin: 0, isTextBox: true, fit: "shrink", objectName: "!!title" });
  if (s.sub) slide.addText(inline(s.sub, { color: K.muted }), { x: M, y: 5.2, w: 7.4, h: 1.2, fontSize: 20, valign: "top", margin: 0, isTextBox: true, objectName: "!!sub" });
  return [{ slide, clicks: s.sub ? [[{ name: "!!sub" }]] : [] }];
};

T.recap = async (pres, s, ctx) => {
  const slide = ctx.add("DARK");
  orb(slide, 9.2, 1.4, 4.9);
  slide.addText("✓", { x: 9.2, y: 1.4, w: 4.9, h: 4.9, fontSize: 130, bold: true, color: K.paper, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "!!glyph" });
  kicker(slide, ctx.kicker(), true);
  title(slide, s.title || "Recap", { color: K.paper });
  const pt = fit(s.items || [], 7.9, 4.95, 22, 14);
  slide.addText(bulletRuns(s.items, pt, K.paper, { bulletColor: K.accent }).runs, { x: M, y: 1.85, w: 7.9, h: 4.95, valign: "top", margin: 0, isTextBox: true, objectName: "!!body" });
  return [{ slide, clicks: [[{ name: "!!body", byPara: true }]] }];
};

// ---------- deck ----------

export async function buildDeck({ meta, slides }, outFile, dir) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = `${meta.course} — Session ${meta.session}: ${meta.title}`;
  pres.author = meta.track;
  pres.theme = { headFontFace: F.head, bodyFontFace: F.body };

  const num = { x: W - 1.35, y: H - 0.5, w: 0.8, h: 0.3, fontSize: 11, align: "right" };
  pres.defineSlideMaster({ title: "LIGHT", background: { color: K.paper }, slideNumber: { ...num, color: K.muted } });
  pres.defineSlideMaster({ title: "DARK", background: { color: K.ink }, slideNumber: { ...num, color: K.mutedDark } });

  const fx = [null];
  let section = "Introduction", sectionNo = 0;
  pres.addSection({ title: section });
  const ctx = {
    meta, dir,
    get sectionNo() { return sectionNo; },
    kicker: () => [meta.courseShort || meta.course, `Session ${meta.session}`, sectionNo ? section : null].filter(Boolean).join("  ·  "),
    add(master, notes) {
      const slide = pres.addSlide({ masterName: master, sectionTitle: section });
      const n = notes ?? ctx._notes;
      if (n) slide.addNotes(String(n).trim());
      return slide;
    },
  };

  for (const s of slides) {
    const build = T[s.type];
    if (!build) throw new Error(`Unknown slide type "${s.type}" (slide "${s.title || ""}"). Types: ${Object.keys(T).join(", ")}`);
    if (s.type === "section") { sectionNo += 1; section = plain(s.title); pres.addSection({ title: section }); }
    ctx._notes = s.notes;
    const made = await build(pres, s, ctx);
    for (const m of made) fx.push({ transition: m.transition || (fx.length > 1 ? { type: "morph", option: "byObject" } : undefined), clicks: m.clicks, bullets: m.bullets });
  }

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  await pres.writeFile({ fileName: outFile });
  await postProcess(outFile, { themeName: THEME_NAME, schemeColors, fx, bulletColor: K.accent });
  return fx.length - 1;
}
