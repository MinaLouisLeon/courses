// A custom hook: the "open or closed?" logic every drawer, menu and dialog needs, written once and tested once.
// Components that use it keep only their markup.
import { useCallback, useState } from "react";

export interface Disclosure {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export function useDisclosure(initiallyOpen = false): Disclosure {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  // Stable functions: safe to pass to memoized children or effects
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((current) => !current), []);
  return { isOpen, open, close, toggle };
}
