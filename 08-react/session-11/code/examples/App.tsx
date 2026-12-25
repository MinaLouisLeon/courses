// The examples gallery: one tab per topic.   npm run dev
import { useState, type ReactNode } from "react";
import { ReviewDemo } from "./01-code-review/ReviewDemo.tsx";
import { AccessibilityDemo } from "./02-accessibility/AccessibilityDemo.tsx";
import { ModernReactDemo } from "./03-modern-react/ModernReactDemo.tsx";
import { TasksPreview } from "./TasksPreview.tsx";

const TABS: { id: string; label: string; view: ReactNode }[] = [
  { id: "review", label: "1 · Before and after a review", view: <ReviewDemo /> },
  { id: "a11y", label: "2 · Accessible components", view: <AccessibilityDemo /> },
  { id: "modern", label: "3 · React 19 features", view: <ModernReactDemo /> },
  { id: "tasks", label: "Your tasks", view: <TasksPreview /> },
];

export function App() {
  const [tab, setTab] = useState("review");
  const current = TABS.find((t) => t.id === tab)!;
  return (
    <main>
      <h1>Case studies and best practices</h1>
      <nav className="tabs" aria-label="Examples">
        {TABS.map((t) => (
          <button key={t.id} type="button" aria-pressed={t.id === tab} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </nav>
      <section key={tab} aria-label={current.label}>{current.view}</section>
    </main>
  );
}
