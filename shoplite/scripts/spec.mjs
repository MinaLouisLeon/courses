// Reads a feature spec (FEATURE.md) into its parts. Used by check-docs.mjs and trace.mjs.
import { readFileSync } from "node:fs";

export function readSpec(file) {
  const text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const sections = text.split(/^### /m).slice(1).map((s) => {
    const [heading, ...rest] = s.split("\n");
    return { heading: heading.trim(), body: rest.join("\n").split(/^## /m)[0] };
  });
  const rules = [...text.matchAll(/^- \*\*(BR-\d+)\*\*/gm)].map((m) => m[1]);
  const stories = sections.filter((s) => /^US-\d+\b/.test(s.heading)).map((s) => ({ id: s.heading.split(" ")[0], ...s }));
  const useCases = sections.filter((s) => /^UC-\d+\b/.test(s.heading)).map((s) => ({ id: s.heading.split(" ")[0], ...s }));
  const criteria = sections
    .filter((s) => /^[A-Z]{2,5}-\d+\b/.test(s.heading) && !/^(US|UC|BR|NFR)-/.test(s.heading))
    .map((s) => {
      const refs = s.heading.match(/\(([^)]*)\)\s*$/)?.[1].split(",").map((r) => r.trim()) ?? [];
      return { id: s.heading.split(" ")[0], title: s.heading.replace(/\s*\([^)]*\)\s*$/, "").split(" ").slice(1).join(" "), refs, ...s };
    });
  return { text, rules, stories, useCases, criteria };
}
