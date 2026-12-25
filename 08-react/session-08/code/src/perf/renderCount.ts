// Development-only: components call countRender("name") while rendering, so demos and tests can count renders.
export const renderCounts: Record<string, number> = {};

export function countRender(name: string) {
  renderCounts[name] = (renderCounts[name] ?? 0) + 1;
}

export function resetRenderCounts() {
  for (const key of Object.keys(renderCounts)) delete renderCounts[key];
}
