// Measure first: the <Profiler> API, render counts, and Core Web Vitals from real users' browsers.
import { Profiler, useEffect, useState, useSyncExternalStore, type ProfilerOnRenderCallback } from "react";
import { onCLS, onINP, onLCP, onTTFB, type Metric } from "web-vitals";
import { makeCatalogue, slowDown } from "../../src/data/catalogue.ts";
import { formatEGP } from "../../src/data/products.ts";

const CATALOGUE = makeCatalogue(300);

function SlowRow({ name, price }: { name: string; price: number }) {
  slowDown(0.2); // 300 rows × 0.2 ms ≈ 60 ms per render: slow enough to see in the Profiler
  return <li>{name} · {formatEGP(price)}</li>;
}

interface Sample {
  phase: string;
  actual: number;
  base: number;
}

// The samples live outside React. If onRender set state in ProfiledList, that state change would re-render the
// profiled tree, which would call onRender again: an endless loop. A tiny store read by a separate component avoids it.
let samples: Sample[] = [];
const listeners = new Set<() => void>();
const sampleStore = {
  add(sample: Sample) {
    samples = [...samples.slice(-5), sample];
    listeners.forEach((l) => l());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  get: () => samples,
};

// React calls this after every commit of the tree inside <Profiler>
const onRender: ProfilerOnRenderCallback = (_id, phase, actualDuration, baseDuration) => {
  // actualDuration: time spent rendering this commit; baseDuration: the whole subtree without memoization
  sampleStore.add({ phase, actual: actualDuration, base: baseDuration });
};

function SampleTable() {
  const rows = useSyncExternalStore(sampleStore.subscribe, sampleStore.get);
  return (
    <table className="vitals">
      <thead><tr><th>Phase</th><th>Actual</th><th>Base</th></tr></thead>
      <tbody>
        {rows.map((s, i) => (
          <tr key={i}><td>{s.phase}</td><td>{s.actual.toFixed(1)} ms</td><td>{s.base.toFixed(1)} ms</td></tr>
        ))}
      </tbody>
    </table>
  );
}

function ProfiledList() {
  const [query, setQuery] = useState("");
  const shown = CATALOGUE.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="card">
      <h2 className="h6">The Profiler API</h2>
      <label>Search <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <SampleTable />
      <Profiler id="ProductList" onRender={onRender}>
        <ul className="list">{shown.map((p) => <SlowRow key={p.id} name={p.name} price={p.price} />)}</ul>
      </Profiler>
      <p className="hint">Open React DevTools → Profiler, press record, type a letter, stop: the flame graph shows the same.</p>
    </div>
  );
}

function WebVitals() {
  const [metrics, setMetrics] = useState<Record<string, Metric>>({});
  useEffect(() => {
    const report = (m: Metric) => setMetrics((all) => ({ ...all, [m.name]: m }));
    // In a real app, send these to your analytics: navigator.sendBeacon("/analytics", JSON.stringify(m))
    onLCP(report, { reportAllChanges: true });
    onINP(report, { reportAllChanges: true });
    onCLS(report, { reportAllChanges: true });
    onTTFB(report);
  }, []);
  return (
    <div className="card">
      <h2 className="h6">Core Web Vitals (web-vitals)</h2>
      <table className="vitals">
        <thead><tr><th>Metric</th><th>Value</th><th>Rating</th></tr></thead>
        <tbody>
          {Object.values(metrics).map((m) => (
            <tr key={m.name}>
              <td>{m.name}</td>
              <td>{m.name === "CLS" ? m.value.toFixed(3) : `${Math.round(m.value)} ms`}</td>
              <td>{m.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="hint">INP appears after you click or type; LCP after the first interaction or when the tab is hidden.</p>
    </div>
  );
}

export function MeasureDemo() {
  return (
    <div className="cols">
      <ProfiledList />
      <WebVitals />
    </div>
  );
}
