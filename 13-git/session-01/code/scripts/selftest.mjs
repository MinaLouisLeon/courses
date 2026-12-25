// For the instructor: every kata must fail when just started and pass when solved. node scripts/selftest.mjs
import { KATAS, checkKata, startKata } from "./kata.mjs";
import path from "node:path";

// The solutions commit as a student would, so they need a name and email even on a machine without git config
Object.assign(process.env, {
  GIT_AUTHOR_NAME: "Student Name", GIT_AUTHOR_EMAIL: "student@example.com",
  GIT_COMMITTER_NAME: "Student Name", GIT_COMMITTER_EMAIL: "student@example.com",
});

const quiet = (fn) => {
  const log = console.log;
  console.log = () => {};
  try { return fn(); } finally { console.log = log; }
};

let failures = 0;
for (const [name, kata] of Object.entries(KATAS)) {
  const dir = startKata(name);
  const fresh = quiet(() => checkKata(name));
  kata.solve(dir, name);
  const solved = quiet(() => checkKata(name));
  const ok = !fresh && solved;
  if (!ok) failures++;
  console.log(`${ok ? "✓" : "✗"} ${name.padEnd(20)} fresh: ${fresh ? "PASSES (wrong)" : "fails"}   solved: ${solved ? "passes" : "FAILS (wrong)"}`);
  if (!solved) checkKata(name);
}
console.log(failures ? `\n✗ ${failures} kata(s) wrong` : "\n✓ Every kata fails fresh and passes solved");
process.exit(failures ? 1 : 0);
