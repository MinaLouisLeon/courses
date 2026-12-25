// The examples gallery: one tab per topic.   npm run dev
import { useState } from "react";
import type { ReactNode } from "react";
import { PropsDemo } from "./01-props/PropsDemo.tsx";
import { StateDemo } from "./02-state/StateDemo.tsx";
import { EventsDemo } from "./03-events/EventsDemo.tsx";
import { RefsDemo } from "./04-refs/RefsDemo.tsx";
import { HooksDemo } from "./05-hooks/HooksDemo.tsx";
import { ContextDemo } from "./06-context/ContextDemo.tsx";
import { GenericsDemo } from "./07-generics/GenericsDemo.tsx";
import { ServicesDemo } from "./08-services/ServicesDemo.tsx";

const TABS = [
  { id: "props", label: "1 · Props", view: <PropsDemo /> },
  { id: "state", label: "2 · State", view: <StateDemo /> },
  { id: "events", label: "3 · Events", view: <EventsDemo /> },
  { id: "refs", label: "4 · Refs", view: <RefsDemo /> },
  { id: "hooks", label: "5 · Hooks", view: <HooksDemo /> },
  { id: "context", label: "6 · Context", view: <ContextDemo /> },
  { id: "generics", label: "7 · Generic components", view: <GenericsDemo /> },
  { id: "services", label: "8 · Services", view: <ServicesDemo /> },
] as const satisfies readonly { id: string; label: string; view: ReactNode }[];

type TabId = (typeof TABS)[number]["id"];

export function App() {
  const [tab, setTab] = useState<TabId>("props");
  const current = TABS.find((t) => t.id === tab)!;
  return (
    <main>
      <h1>TypeScript with React</h1>
      <nav aria-label="Examples">
        {TABS.map((t) => (
          <button key={t.id} type="button" aria-pressed={t.id === tab} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>
      <section aria-label={current.label}>{current.view}</section>
      <p className="hint">Open each example's file in examples/ to read the types.</p>
    </main>
  );
}
