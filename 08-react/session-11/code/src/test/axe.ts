// Automated accessibility checks in tests: axe-core finds about a third to a half of WCAG problems
// (missing names, labels, contrast in real browsers, invalid ARIA). Keyboard and screen-reader testing find the rest.
import axe from "axe-core";

export async function a11yViolations(container: Element) {
  const results = await axe.run(container, {
    rules: { "color-contrast": { enabled: false }, region: { enabled: false } }, // jsdom can't compute colours; demos aren't whole pages
  });
  return results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`);
}
