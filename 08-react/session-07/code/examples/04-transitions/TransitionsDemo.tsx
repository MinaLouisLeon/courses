// useDeferredValue and useTransition: urgent updates (typing, clicking) first, slow ones after.
import { memo, useDeferredValue, useState, useTransition } from "react";
import { makeCatalogue, slowDown } from "../../src/data/catalogue.ts";
import { formatEGP } from "../../src/data/products.ts";

const CATALOGUE = makeCatalogue(250);

// memo is required: React re-renders this with the OLD deferred value first, and memo skips that render
const SlowResults = memo(function SlowResults({ query }: { query: string }) {
  const shown = CATALOGUE.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <ul className="list">
      {shown.map((p) => {
        slowDown(0.6);
        return <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>;
      })}
    </ul>
  );
});

function DeferredSearch({ deferred }: { deferred: boolean }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query); // lags behind query while React renders the slow list
  const listQuery = deferred ? deferredQuery : query;
  return (
    <div className="card">
      <h2 className="h6">{deferred ? "With useDeferredValue" : "Without (the input freezes)"}</h2>
      <label>Search <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <div className={listQuery !== query ? "stale" : ""}>
        <SlowResults query={listQuery} />
      </div>
    </div>
  );
}

const TABS = ["Description", "Specifications", "Reviews"] as const;

function SlowTab({ tab }: { tab: string }) {
  if (tab === "Reviews") slowDown(400);
  return <p>{tab} content{tab === "Reviews" ? " (slow to render)" : ""}.</p>;
}

function TabsWithTransition() {
  const [tab, setTab] = useState<string>("Description");
  const [isPending, startTransition] = useTransition();
  return (
    <div className="card">
      <h2 className="h6">useTransition</h2>
      <div className="row" role="group" aria-label="Product tabs">
        {TABS.map((t) => (
          <button key={t} type="button" aria-pressed={t === tab} onClick={() => startTransition(() => setTab(t))}>{t}</button>
        ))}
      </div>
      {isPending && <p className="hint">Loading the tab…</p>}
      <div className={isPending ? "stale" : ""}><SlowTab tab={tab} /></div>
      <p className="hint">Click Reviews, then Description straight away: the transition is interrupted and the page never freezes.</p>
    </div>
  );
}

export function TransitionsDemo() {
  return (
    <div className="cols">
      <DeferredSearch deferred={false} />
      <DeferredSearch deferred />
      <TabsWithTransition />
    </div>
  );
}
