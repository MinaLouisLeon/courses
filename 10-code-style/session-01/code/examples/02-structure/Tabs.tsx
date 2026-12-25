// A compound component: Root, List, Tab and Panel share state through a context, so the page decides the markup and
// order while the tabs keep the behaviour (roles, ids, arrow keys) in one place. Imported as a namespace, the way
// Radix and other component libraries do it (and Fast Refresh keeps working, since the file exports only components):
//
//   import * as Tabs from "./Tabs.tsx";
//
//   <Tabs.Root defaultValue="specs">
//     <Tabs.List label="Product details">
//       <Tabs.Tab value="specs">Specifications</Tabs.Tab>
//       <Tabs.Tab value="reviews">Reviews</Tabs.Tab>
//     </Tabs.List>
//     <Tabs.Panel value="specs">…</Tabs.Panel>
//     <Tabs.Panel value="reviews">…</Tabs.Panel>
//   </Tabs.Root>
import { createContext, use, useId, useState, type KeyboardEvent, type ReactNode } from "react";

interface TabsState {
  id: string;
  value: string;
  select: (value: string) => void;
}

const TabsContext = createContext<TabsState | null>(null);

function useTabs(part: string): TabsState {
  const tabs = use(TabsContext);
  if (!tabs) throw new Error(`<Tabs.${part}> must be inside <Tabs.Root>`); // a clear message beats "cannot read null"
  return tabs;
}

const idFor = (id: string, kind: "tab" | "panel", value: string) => `${id}-${kind}-${value}`;

interface TabsProps {
  defaultValue: string;
  children: ReactNode;
}

export function Root({ defaultValue, children }: TabsProps) {
  const [value, setValue] = useState(defaultValue);
  const id = useId();
  return <TabsContext value={{ id, value, select: setValue }}>{children}</TabsContext>;
}

export function List({ label, children }: { label: string; children: ReactNode }) {
  // Arrow keys move between tabs (the ARIA tabs pattern); Home and End jump to the ends
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const tabs = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const current = tabs.indexOf(document.activeElement as HTMLButtonElement);
    const next = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: tabs.length - 1 }[
      event.key
    ];
    if (next === undefined || current === -1) return;
    event.preventDefault();
    const target = tabs[(next + tabs.length) % tabs.length];
    target?.focus();
    target?.click();
  }
  return (
    // The tabs inside are the focusable elements (the ARIA tabs pattern), not the list itself
    // oxlint-disable-next-line jsx-a11y/interactive-supports-focus
    <div role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {children}
    </div>
  );
}

export function Tab({ value, children }: { value: string; children: ReactNode }) {
  const tabs = useTabs("Tab");
  const selected = tabs.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={idFor(tabs.id, "tab", value)}
      aria-selected={selected}
      aria-controls={idFor(tabs.id, "panel", value)}
      tabIndex={selected ? 0 : -1}
      onClick={() => tabs.select(value)}
    >
      {children}
    </button>
  );
}

export function Panel({ value, children }: { value: string; children: ReactNode }) {
  const tabs = useTabs("Panel");
  if (tabs.value !== value) return null;
  return (
    <div
      role="tabpanel"
      id={idFor(tabs.id, "panel", value)}
      aria-labelledby={idFor(tabs.id, "tab", value)}
      tabIndex={0}
    >
      {children}
    </div>
  );
}
