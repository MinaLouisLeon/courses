// The examples gallery: one tab per topic.   npm run dev   (npm run dev:compiler for React Compiler)
import { lazy, Suspense, useState, type ReactNode } from "react";
import { MeasureDemo } from "./01-measure/MeasureDemo.tsx";
import { RenderingDemo } from "./02-rendering/RenderingDemo.tsx";
import { MemoDemo } from "./03-memo/MemoDemo.tsx";
import { TransitionsDemo } from "./04-transitions/TransitionsDemo.tsx";
import { LazyLoadingDemo } from "./06-lazy-loading/LazyLoadingDemo.tsx";
import { TasksPreview } from "./TasksPreview.tsx";

// Code splitting at the route/tab level: this tab's code is a separate file, downloaded the first time it's opened
const SplittingDemo = lazy(() => import("./05-code-splitting/SplittingDemo.tsx"));

const TABS: { id: string; label: string; view: ReactNode }[] = [
  { id: "measure", label: "1 · Measure", view: <MeasureDemo /> },
  { id: "rendering", label: "2 · Rendering", view: <RenderingDemo /> },
  { id: "memo", label: "3 · Memoization", view: <MemoDemo /> },
  { id: "transitions", label: "4 · Transitions", view: <TransitionsDemo /> },
  { id: "splitting", label: "5 · Code splitting", view: <SplittingDemo /> },
  { id: "lazy", label: "6 · Lazy loading", view: <LazyLoadingDemo /> },
  { id: "tasks", label: "Your tasks", view: <TasksPreview /> },
];

export function App() {
  const [tab, setTab] = useState("measure");
  const current = TABS.find((t) => t.id === tab)!;
  return (
    <main>
      <h1>Performance</h1>
      <nav className="tabs" aria-label="Examples">
        {TABS.map((t) => (
          <button key={t.id} type="button" aria-pressed={t.id === tab} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </nav>
      <section key={tab} aria-label={current.label}>
        <Suspense fallback={<p role="status">Loading…</p>}>{current.view}</Suspense>
      </section>
    </main>
  );
}
