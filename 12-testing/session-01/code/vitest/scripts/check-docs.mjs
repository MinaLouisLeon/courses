// node scripts/check-docs.mjs docs/returns/FEATURE.md
// Checks a feature spec's structure, the way a reviewer would: stories in the "As a … I want … so that …" form, a
// complete use case, acceptance criteria in Given/When/Then with clear results, and every rule and story covered.
import { existsSync } from "node:fs";
import { readSpec } from "./spec.mjs";

const file = process.argv[2];
if (!file || !existsSync(file)) {
  console.error("Usage: node scripts/check-docs.mjs <FEATURE.md>");
  process.exit(2);
}
const spec = readSpec(file);
const problems = [];
const fail = (message) => problems.push(message);

// IDs are unique
const ids = [...spec.stories, ...spec.useCases, ...spec.criteria].map((x) => x.id).concat(spec.rules);
for (const id of new Set(ids)) if (ids.filter((x) => x === id).length > 1) fail(`${id} is used more than once`);

if (spec.rules.length === 0) fail("No business rules: list them as \"- **BR-1** …\"");
const vagueRule = /\b(reasonable|some|several|many|few|soon|appropriate|normally|usually|etc\.?)\b/i;
for (const m of spec.text.matchAll(/^- \*\*(BR-\d+)\*\*(.*)$/gm)) {
  const word = m[2].match(vagueRule)?.[0];
  if (word) fail(`${m[1]}: "${word}" isn't a rule anyone can test: give the number or the list`);
}
if (spec.stories.length === 0) fail("No user stories: add \"### US-1 Title\" sections");
for (const story of spec.stories) {
  const text = story.body.replace(/\*\*/g, "").replace(/\s+/g, " ");
  if (!/\bAs (a|an|the) [^,]+,? I want .+,? so that .+/i.test(text)) fail(`${story.id}: write it as "As a <who>, I want <what>, so that <why>"`);
}

if (spec.useCases.length === 0) fail("No use case: add a \"### UC-1 Title\" section");
for (const uc of spec.useCases) {
  for (const row of ["Actor", "Preconditions", "Trigger", "Postconditions"]) {
    if (!new RegExp(`^\\|\\s*${row}\\s*\\|\\s*\\S`, "mi").test(uc.body)) fail(`${uc.id}: the table needs a "${row}" row`);
  }
  for (const part of ["Main flow", "Exceptions"]) if (!uc.body.includes(`**${part}**`)) fail(`${uc.id}: add the **${part}** section`);
  const steps = uc.body.split("**Main flow**")[1]?.split(/\*\*[A-Z]/)[0].match(/^\d+\. /gm) ?? [];
  if (steps.length < 3) fail(`${uc.id}: the main flow needs at least 3 numbered steps`);
}

if (spec.criteria.length === 0) fail("No acceptance criteria: add \"### ABC-01 Title (US-1, BR-1)\" sections");
const vague = /\b(works?|properly|correctly|appropriate(ly)?|user-friendly|fast|quickly|easily|etc\.?|should be (ok|fine))\b/i;
for (const ac of spec.criteria) {
  const lines = ac.body.split("\n").map((l) => l.replace(/\*\*/g, "").trim()).filter((l) => l.startsWith("- "));
  const at = (word) => lines.findIndex((l) => l.startsWith(`- ${word} `));
  const [g, w, t] = [at("Given"), at("When"), at("Then")];
  if (g < 0 || w < 0 || t < 0) fail(`${ac.id}: needs **Given**, **When** and **Then** lines`);
  else if (!(g < w && w < t)) fail(`${ac.id}: put Given, When and Then in that order`);
  for (const line of lines.filter((l) => /^- (Then|And) /.test(l))) {
    if (vague.test(line)) fail(`${ac.id}: "${line.slice(2)}" can't be tested: say exactly what happens`);
  }
  const storyRefs = ac.refs.filter((r) => r.startsWith("US-"));
  if (storyRefs.length === 0) fail(`${ac.id}: name its story in the heading, e.g. (US-1, BR-2)`);
  for (const ref of ac.refs) {
    const known = ref.startsWith("US-") ? spec.stories.some((s) => s.id === ref) : ref.startsWith("BR-") ? spec.rules.includes(ref) : false;
    if (!known) fail(`${ac.id}: refers to ${ref}, which isn't defined`);
  }
}
for (const story of spec.stories) {
  if (!spec.criteria.some((ac) => ac.refs.includes(story.id))) fail(`${story.id} has no acceptance criteria`);
}
for (const rule of spec.rules) {
  if (!spec.criteria.some((ac) => ac.refs.includes(rule))) fail(`${rule} isn't checked by any acceptance criterion`);
}

console.log(`${file}: ${spec.rules.length} rules, ${spec.stories.length} stories, ${spec.useCases.length} use case(s), ${spec.criteria.length} acceptance criteria`);
if (problems.length) {
  console.log(problems.map((p) => `  ✗ ${p}`).join("\n"));
  console.log(`\n✗ ${problems.length} problem(s)`);
  process.exit(1);
}
console.log("✓ The spec is complete and every criterion can be tested");
