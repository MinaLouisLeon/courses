#!/usr/bin/env node
// Build the instructor guide (PDF) and slides (PPTX) for one or more sessions.
//
//   npm run build -- 08-react/session-01            one session
//   npm run build -- 08-react                       every session in a course
//   npm run build -- --all                          everything
//   npm run build -- 08-react/session-01 --only pptx
//
// Each session folder needs a content.md. Outputs are written next to it.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseSession, variantsOf } from "./parse.mjs";
import { buildDeck } from "./pptx.mjs";
import { buildPdf } from "./pdf.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;
const targets = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--only");

function findSessions(dir, skipShared = true) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name === "node_modules" || e.name.startsWith(".") || (skipShared && e.name === "_shared")) continue;
    const p = path.join(dir, e.name);
    if (fs.existsSync(path.join(p, "content.md"))) out.push(p);
    else out.push(...findSessions(p, skipShared));
  }
  return out;
}

let sessions = [];
if (args.includes("--all")) sessions = findSessions(ROOT);
for (const t of targets) {
  const p = path.resolve(process.cwd(), t);
  if (fs.existsSync(path.join(p, "content.md"))) sessions.push(p);
  else if (fs.existsSync(p)) sessions.push(...findSessions(p, false));
  else { console.error(`Not found: ${t}`); process.exitCode = 1; }
}
if (!sessions.length) { console.log("Nothing to build. Pass a session/course folder or --all."); process.exit(process.exitCode || 0); }

for (const dir of sessions) {
  const file = path.join(dir, "content.md");
  for (const variant of variantsOf(file)) {
    const sfx = variant ? `-${variant}` : "";
    const label = path.relative(ROOT, dir) + (variant ? ` [${variant}]` : "");
    try {
      const parsed = parseSession(file, variant);
      if (only !== "pdf") {
        const n = await buildDeck(parsed, path.join(dir, `slides${sfx}.pptx`), dir);
        console.log(`✓ ${label}: slides${sfx}.pptx (${n} slides)`);
      }
      if (only !== "pptx") {
        const { coverage } = await buildPdf(parsed, path.join(dir, `instructor-guide${sfx}.pdf`));
        const missing = coverage.filter((c) => !c.hit).map((c) => c.topic);
        console.log(`✓ ${label}: instructor-guide${sfx}.pdf` + (coverage.length ? ` (outline ${coverage.length - missing.length}/${coverage.length})` : ""));
        if (missing.length) { console.warn(`  ⚠ outline topics with no section: ${missing.join(" | ")}`); process.exitCode = 2; }
      }
    } catch (e) {
      console.error(`✗ ${label}: ${e.message}`);
      process.exitCode = 1;
    }
  }
}
