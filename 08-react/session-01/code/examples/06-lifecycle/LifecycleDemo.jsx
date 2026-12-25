import { useState } from "react";
import { Buggy, ClassClock, ErrorBoundary, HookClock, LifecycleLogger } from "./Lifecycle.jsx";

export function LifecycleDemo() {
  const [shown, setShown] = useState(true);
  const [log, setLog] = useState([]);
  const add = (line) => setLog((l) => [...l, line]);
  return (
    <div className="cols">
      <div className="card">
        <h3>Every lifecycle method</h3>
        <p className="row">
          <button type="button" onClick={() => setShown((s) => !s)}>{shown ? "Unmount" : "Mount"}</button>
          {shown && <LifecycleLogger log={add} />}
        </p>
        <ol className="log">{log.map((line, i) => <li key={i}>{line}</li>)}</ol>
        <p className="hint">In development, StrictMode mounts, unmounts and mounts again once, to surface missing cleanups.</p>
      </div>
      <div className="card">
        <h3>Mount and unmount</h3>
        {shown && <><ClassClock /><HookClock /></>}
      </div>
      <div className="card">
        <h3>Error boundary</h3>
        <ErrorBoundary><Buggy /></ErrorBoundary>
      </div>
    </div>
  );
}
