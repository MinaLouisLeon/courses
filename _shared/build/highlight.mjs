// Syntax highlighting with shiki — coloured tokens for slides, HTML for the PDF.
import { createHighlighter } from "shiki";
import { codeThemes } from "../theme/tokens.mjs";

const LANGS = ["javascript", "jsx", "typescript", "tsx", "html", "css", "scss", "json", "bash",
  "shellscript", "powershell", "yaml", "markdown", "dockerfile", "sql", "diff", "text"];
const ALIAS = { js: "javascript", ts: "typescript", sh: "bash", shell: "bash", ps: "powershell",
  yml: "yaml", md: "markdown", docker: "dockerfile", txt: "text", plaintext: "text", "": "text" };

let hl;
export async function highlighter() {
  hl ??= await createHighlighter({ themes: [codeThemes.slides, codeThemes.pdf], langs: LANGS });
  return hl;
}

export const normLang = (l = "") => { const k = l.toLowerCase(); return ALIAS[k] ?? (LANGS.includes(k) ? k : "text"); };

// -> [[{ text, color, bold, italic }]] one array per line (colour = 6 hex, no #)
export async function tokensForSlides(code, lang) {
  const h = await highlighter();
  const { tokens } = h.codeToTokens(code.replace(/\n$/, ""), { lang: normLang(lang), theme: codeThemes.slides });
  return tokens.map((line) => line.map((t) => ({
    text: t.content,
    color: (t.color || "#E1E4E8").replace("#", "").slice(0, 6).toUpperCase(),
    bold: !!(t.fontStyle & 2),
    italic: !!(t.fontStyle & 1),
  })));
}

export async function htmlForPdf(code, lang) {
  const h = await highlighter();
  return h.codeToHtml(code.replace(/\n$/, ""), { lang: normLang(lang), theme: codeThemes.pdf });
}
