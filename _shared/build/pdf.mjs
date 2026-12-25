// Builds instructor-guide.pdf: Markdown -> HTML (with boxes, Arabic notes, slide talking points) -> Chrome/Edge print.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";
import MarkdownIt from "markdown-it";
import container from "markdown-it-container";
import puppeteer from "puppeteer-core";
import { highlighter, normLang } from "./highlight.mjs";
import { codeThemes } from "../theme/tokens.mjs";

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const slug = (s) => String(s).toLowerCase().replace(/<[^>]+>/g, "").replace(/[`*]/g, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

// Boxes: ::: name [title]
const BOXES = {
  ar:         { cls: "ar",         label: "ملاحظات للمدرب", rtl: true },
  deprecated: { cls: "deprecated", label: "Deprecated → Modern" },
  demo:       { cls: "demo",       label: "Live demo script" },
  mistakes:   { cls: "mistakes",   label: "Common student mistakes" },
  tip:        { cls: "tip",        label: "Instructor tip" },
  warning:    { cls: "warning",    label: "Watch out" },
  discussion: { cls: "discussion", label: "Discussion questions" },
  lab:        { cls: "lab",        label: "Lab" },
  task:       { cls: "lab",        label: "Task" },
  solution:   { cls: "solution",   label: "Solution" },
  quiz:       { cls: "quiz",       label: "Quiz" },
  answers:    { cls: "solution",   label: "Answer key" },
};

async function makeMd() {
  const h = await highlighter();
  const md = new MarkdownIt({
    html: true, linkify: true, typographer: false,
    highlight(code, info) {
      const [lang, ...rest] = (info || "").trim().split(/\s+/);
      const title = (rest.join(" ").match(/title=("([^"]+)"|(\S+))/) || [])[2] || (rest.join(" ").match(/title=(\S+)/) || [])[1];
      const html = h.codeToHtml(code.replace(/\n$/, ""), { lang: normLang(lang), theme: codeThemes.pdf });
      return `<div class="code">${title ? `<div class="code-title">${esc(title)}</div>` : ""}${html}</div>`;
    },
  });
  // Fences: our highlight returns a full block, so skip markdown-it's <pre> wrapper.
  md.renderer.rules.fence = (tokens, idx, opts) => opts.highlight(tokens[idx].content, tokens[idx].info) + "\n";
  md.renderer.rules.heading_open = (tokens, idx) => {
    const t = tokens[idx], text = tokens[idx + 1].content;
    if (t.tag === "h2" || t.tag === "h3") t.attrSet("id", slug(text));
    return `<${t.tag}${md.renderer.renderAttrs(t)}>`;
  };
  for (const [name, b] of Object.entries(BOXES)) {
    md.use(container, name, {
      render(tokens, idx) {
        const t = tokens[idx];
        if (t.nesting === 1) {
          const title = t.info.trim().slice(name.length).trim();
          return `<div class="box ${b.cls}"${b.rtl ? ' dir="rtl" lang="ar"' : ""}><div class="box-label">${esc(b.label)}</div>${title ? `<div class="box-title">${md.renderInline(title)}</div>` : ""}<div class="box-body">\n`;
        }
        return "</div></div>\n";
      },
    });
  }
  return md;
}

// Slide notes are plain text with a little Markdown. Raw HTML stays off here: a note that mentions {"<script>"}
// would otherwise open a real <script> element and swallow the rest of the guide.
const mdText = new MarkdownIt({ html: false, linkify: true, typographer: false });

function talkingPoints(_md, s) {
  const md = mdText;
  const range = s._from === s._to ? `Slide ${s._from}` : `Slides ${s._from}–${s._to}`;
  const name = s.title || (s.type === "quiz" ? "Quick check" : s.type === "recap" ? "Recap" : s.text ? s.text.replace(/[*`]/g, "") : s.type);
  const parts = [];
  if (s.notes) parts.push(md.render(String(s.notes)));
  (s.steps || []).forEach((st, i) => { if (st.notes) parts.push(`<p><b>Step ${i + 1}.</b> ${md.renderInline(String(st.notes).trim())}</p>`); });
  if (s.type === "quiz" && s.options) parts.push(`<p class="tp-answer">Answer: <b>${"ABCD"[s.answer]}</b> — ${md.renderInline(String(s.options[s.answer]))}</p>`);
  return `<div class="tp"><div class="tp-head"><span class="tp-range">${range}</span><span class="tp-type">${esc(s.type)}</span><span class="tp-title">${md.renderInline(String(name))}</span></div>${parts.length ? `<div class="tp-body">${parts.join("")}</div>` : ""}</div>`;
}

function fontFaces() {
  const f = (pkg, file) => pathToFileURL(require.resolve(`@fontsource/${pkg}/files/${file}`)).href;
  const face = (family, url, weight) => `@font-face{font-family:"${family}";src:url("${url}") format("woff2");font-weight:${weight};font-style:normal;}`;
  return [
    face("Inter", f("inter", "inter-latin-400-normal.woff2"), 400),
    face("Inter", f("inter", "inter-latin-600-normal.woff2"), 600),
    face("Inter", f("inter", "inter-latin-700-normal.woff2"), 700),
    face("JetBrains Mono", f("jetbrains-mono", "jetbrains-mono-latin-400-normal.woff2"), 400),
    face("JetBrains Mono", f("jetbrains-mono", "jetbrains-mono-latin-700-normal.woff2"), 700),
    face("IBM Plex Sans Arabic", f("ibm-plex-sans-arabic", "ibm-plex-sans-arabic-arabic-400-normal.woff2"), 400),
    face("IBM Plex Sans Arabic", f("ibm-plex-sans-arabic", "ibm-plex-sans-arabic-arabic-600-normal.woff2"), 600),
  ].join("\n");
}

export async function buildHtml(parsed) {
  const { meta, markdown, slides } = parsed;
  const md = await makeMd();
  let body = md.render(markdown);
  body = body.replace(/<!--SLIDE:(\d+)-->/g, (_, i) => talkingPoints(md, slides[parsed.autoCount + Number(i)]));

  // Contents from h2s
  const h2s = [...markdown.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  // Outline coverage: every outline topic must have an h2 with the same text (case-insensitive).
  const norm = (s) => s.toLowerCase().replace(/[`*]/g, "").replace(/\s+/g, " ").trim();
  const coverage = (meta.outline || []).map((topic) => {
    const hit = h2s.find((h) => norm(h) === norm(topic) || norm(h).startsWith(norm(topic)));
    return { topic, hit };
  });
  const list = (arr) => (arr || []).map((x) => `<li>${md.renderInline(String(x))}</li>`).join("");
  const autoTp = slides.slice(0, parsed.autoCount).map((s) => talkingPoints(md, s)).join("");
  const variantNote = meta.variant ? `<span class="variant">${esc(meta.variant)} version</span>` : "";

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(meta.title)}</title>
<style>${fontFaces()}\n${fs.readFileSync(path.join(HERE, "../theme/guide.css"), "utf8")}</style></head><body>
<section class="cover">
  <div class="cover-orb">${esc(meta.glyph || "</>")}</div>
  <div class="cover-kicker">${esc(meta.track)} · Course ${esc(meta.courseNo)} · Session ${esc(meta.session)}</div>
  <h1 class="cover-title">${md.renderInline(String(meta.title))}</h1>
  ${meta.subtitle ? `<p class="cover-sub">${md.renderInline(String(meta.subtitle))}</p>` : ""}
  <div class="cover-meta"><div><span>Course</span>${esc(meta.course)}</div><div><span>Document</span>Instructor Guide ${variantNote}</div><div><span>Version</span>${esc(meta.version || "1.0")}</div></div>
</section>
<section class="glance">
  <h1>Session at a glance</h1>
  <div class="glance-grid">
    <div><h3>Learning objectives</h3><p class="small">By the end of this session students can:</p><ul class="check">${list(meta.objectives)}</ul></div>
    <div><h3>Prerequisites</h3><ul>${list(meta.prerequisites)}</ul>
      <h3>Materials</h3><ul>${list(meta.materials || ["`slides.pptx` — presentation deck", "`code/` — examples, tasks, solutions, assignments"])}</ul></div>
  </div>
  ${coverage.length ? `<h3>Outline coverage</h3><table class="coverage"><thead><tr><th>Outline topic</th><th>Covered in</th></tr></thead><tbody>${coverage.map((c) =>
    `<tr><td>${md.renderInline(c.topic)}</td><td>${c.hit ? `<a href="#${slug(c.hit)}">✓ ${md.renderInline(c.hit)}</a>` : `<span class="missing">✗ not covered</span>`}</td></tr>`).join("")}</tbody></table>` : ""}
  ${meta.flow ? `<h3>Suggested session flow</h3><ol class="flow">${list(meta.flow)}</ol><p class="small">No fixed timings — adapt the pace to the group.</p>` : ""}
</section>
<section class="toc"><h1>Contents</h1><ol>${h2s.map((h) => `<li><a href="#${slug(h)}">${md.renderInline(h)}</a></li>`).join("")}</ol>
  ${autoTp ? `<h3>Opening slides</h3>${autoTp}` : ""}
  <p class="small legend"><span class="tp-chip">Slide</span> boxes show the talking points for each slide. <span class="ar-chip">ملاحظات</span> boxes are Arabic notes for the instructor.</p>
</section>
<main>${body}</main>
</body></html>`;
  return { html, coverage };
}

function findBrowser() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const pf = [process.env["PROGRAMFILES"], process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA].filter(Boolean);
  const c = {
    win32: pf.flatMap((p) => [`${p}\\Google\\Chrome\\Application\\chrome.exe`, `${p}\\Microsoft\\Edge\\Application\\msedge.exe`]),
    darwin: ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge", "/Applications/Chromium.app/Contents/MacOS/Chromium"],
    linux: ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge"],
  }[os.platform()] || [];
  const hit = c.find((p) => fs.existsSync(p));
  if (!hit) throw new Error("No Chrome or Edge found. Install one, or set CHROME_PATH to its executable.");
  return hit;
}

export async function buildPdf(parsed, outFile) {
  const { html, coverage } = await buildHtml(parsed);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const tmp = outFile.replace(/\.pdf$/, ".html");
  fs.writeFileSync(tmp, html);
  const browser = await puppeteer.launch({ executablePath: findBrowser(), headless: true, args: ["--no-sandbox", "--allow-file-access-from-files"] });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(tmp).href, { waitUntil: "networkidle0" });
    await page.evaluateHandle("document.fonts.ready");
    const { meta } = parsed;
    const foot = `<div style="font-family:Inter,Arial,sans-serif;font-size:7.5pt;color:#5D6279;width:100%;padding:0 16mm;display:flex;justify-content:space-between;">
      <span>${esc(meta.courseShort || meta.course)} · Session ${esc(meta.session)} — ${esc(String(meta.title).replace(/[*`]/g, ""))}${meta.variant ? ` (${esc(meta.variant)})` : ""}</span>
      <span>Instructor Guide · <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;
    await page.pdf({ path: outFile, format: "A4", printBackground: true, displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: foot,
      margin: { top: "16mm", bottom: "18mm", left: "16mm", right: "16mm" }, outline: true, tagged: true });
  } finally {
    await browser.close();
    if (!process.env.KEEP_HTML) fs.rmSync(tmp, { force: true });
  }
  return { coverage };
}
