// A generic custom hook: the value's type comes from the initial value
import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initial : (JSON.parse(saved) as T);   // trusts the stored JSON (Session 4: validate it)
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage blocked: keep the value in memory only
    }
  }, [key, value]);

  return [value, setValue] as const;   // "as const": a tuple [T, setter], not an array of either
}
