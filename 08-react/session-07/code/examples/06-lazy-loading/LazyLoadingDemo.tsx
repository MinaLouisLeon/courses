// Lazy loading: images, and components that mount only when they're about to be seen.
import { PRODUCTS } from "../../src/data/products.ts";
import { useInView } from "./useInView.ts";

function Recommendations() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="card">
      <h2 className="h6">You may also like</h2>
      {inView ? (
        <ul>{PRODUCTS.slice(0, 3).map((p) => <li key={p.id}>{p.name}</li>)}</ul>
      ) : (
        <div className="placeholder" aria-hidden="true" />
      )}
      <p className="hint">Mounted {inView ? "now" : "not yet"}: this is where a request for recommendations would go.</p>
    </div>
  );
}

export function LazyLoadingDemo() {
  return (
    <div>
      <div className="cols">
        {PRODUCTS.map((p, i) => (
          <figure key={p.id} className="card">
            <img
              src={`/images/products/${p.id}-400.jpg`}
              srcSet={`/images/products/${p.id}-400.jpg 400w, /images/products/${p.id}-800.jpg 800w`}
              sizes="(min-width: 60rem) 20rem, 100vw"
              width={400}
              height={300}
              alt={p.name}
              loading={i < 2 ? "eager" : "lazy"} // never lazy-load the image that is likely the LCP
              fetchPriority={i === 0 ? "high" : "auto"}
              decoding="async"
            />
            <figcaption>{p.name}</figcaption>
          </figure>
        ))}
      </div>
      <div className="tall">Scroll down</div>
      <Recommendations />
    </div>
  );
}
