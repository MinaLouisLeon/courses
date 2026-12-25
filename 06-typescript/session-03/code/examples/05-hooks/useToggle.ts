import { useCallback, useState } from "react";

// An explicit return type documents the hook's API
export function useToggle(initial = false): [on: boolean, toggle: () => void] {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn((v) => !v), []);
  return [on, toggle];
}
