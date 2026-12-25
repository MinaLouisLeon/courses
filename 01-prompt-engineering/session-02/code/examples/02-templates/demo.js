import { placeholders } from "./template.js";
import { NEW_COMPONENT, newComponentPrompt } from "./prompts.js";

console.log("Placeholders:", placeholders(NEW_COMPONENT));

console.log("\n--- Filled prompt ---\n");
console.log(
  newComponentPrompt({
    stack: "React 19, Vite and CSS modules",
    name: "Badge",
    props: "{ label: string, tone: 'info' | 'success' | 'danger' }",
    requirements: "1. Rounded pill shape\n2. Colour depends on tone\n3. Uses a <span>",
  })
);

console.log("\n--- Missing value ---\n");
try {
  newComponentPrompt({ stack: "React 19", name: "Badge" });
} catch (e) {
  console.log("Error:", e.message);
}
