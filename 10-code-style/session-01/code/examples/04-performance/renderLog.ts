// A tiny render counter for the examples: useRenderCount("Row") adds 1 after every render of that component.
// In a real app, use React DevTools (Profiler, "Highlight updates when components render") instead.
import { useEffect } from "react";

export const renderLog: Record<string, number> = {};

export function resetRenderLog(): void {
  for (const key of Object.keys(renderLog)) delete renderLog[key];
}

export function useRenderCount(name: string): void {
  useEffect(() => {
    renderLog[name] = (renderLog[name] ?? 0) + 1;
  });
}
