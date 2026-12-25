// The tests' render counter: useRenderCount("OrderRow") adds 1 after every render of that component.
// Keep the useRenderCount("OrderRow") call in your row component. Don't change this file.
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
