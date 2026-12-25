// React.lazy + Suspense: load a component's code only when it's needed, and preload it when it probably will be.
import { lazy, Suspense, useState } from "react";

const loadReviews = () => import("./ReviewsChart.tsx");
const ReviewsChart = lazy(loadReviews); // the module's default export is the component

// A named export needs a small adapter, because lazy() expects { default: Component }
const DeliveryMap = lazy(() => import("./DeliveryMap.tsx").then((m) => ({ default: m.DeliveryMap })));

export default function SplittingDemo() {
  const [showReviews, setShowReviews] = useState(false);
  const [showMap, setShowMap] = useState(false);
  return (
    <div className="cols">
      <div className="card">
        <h2 className="h6">Load on click, preload on hover</h2>
        <button
          type="button"
          onPointerEnter={loadReviews} // the download starts before the click: often done by then
          onFocus={loadReviews}
          onClick={() => setShowReviews(true)}
        >
          Show the ratings chart
        </button>
        {showReviews && (
          <Suspense fallback={<p role="status">Loading the chart…</p>}>
            <ReviewsChart />
          </Suspense>
        )}
        <p className="hint">DevTools → Network → JS: a new file appears when you hover the button.</p>
      </div>
      <div className="card">
        <h2 className="h6">A named export</h2>
        <button type="button" onClick={() => setShowMap(true)}>Show delivery areas</button>
        {showMap && (
          <Suspense fallback={<p role="status">Loading the map…</p>}>
            <DeliveryMap />
          </Suspense>
        )}
      </div>
      <div className="card">
        <h2 className="h6">This whole tab</h2>
        <p>This tab is itself loaded with <code>lazy()</code> in <code>App.tsx</code>. Run <code>npm run build</code> and look at the separate <code>SplittingDemo-….js</code> file, or <code>npm run analyze</code> for a map of every chunk.</p>
      </div>
    </div>
  );
}
