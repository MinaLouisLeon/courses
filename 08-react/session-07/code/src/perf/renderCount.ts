// Development-only instrumentation: components call countRender("name") while rendering,
// so the examples and the tests can see how often each one renders. Never ship this.
export const renderCounts: Record<string, number> = {};

export function countRender(name: string) {
  renderCounts[name] = (renderCounts[name] ?? 0) + 1;
}

export function resetRenderCounts() {
  for (const key of Object.keys(renderCounts)) delete renderCounts[key];
}

/** The sum of the counts whose names start with prefix (e.g. every "card:" entry). */
export function rendersOf(prefix: string) {
  return Object.entries(renderCounts).filter(([k]) => k.startsWith(prefix)).reduce((n, [, v]) => n + v, 0);
}
