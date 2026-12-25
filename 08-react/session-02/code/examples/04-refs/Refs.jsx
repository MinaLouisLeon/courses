// Refs: a box that survives re-renders without causing one. For DOM nodes and for values.
import { Component, createRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { PRODUCTS } from "../../src/data/products.js";

// 1. A DOM ref: focus an input
export function SearchFocus() {
  const inputRef = useRef(null);
  return (
    <p className="row">
      <input ref={inputRef} aria-label="Search products" placeholder="Search…" />
      <button type="button" onClick={() => inputRef.current.focus()}>Focus search</button>
    </p>
  );
}

// 2. Callback refs: one ref per list item, kept in a Map; React 19 lets the callback return a cleanup
export function ScrollToProduct() {
  const nodes = useRef(new Map());
  return (
    <>
      <p className="row">{PRODUCTS.map((p) => <button key={p.id} type="button" onClick={() => nodes.current.get(p.id)?.scrollIntoView({ behavior: "smooth", block: "nearest" })}>{p.id}</button>)}</p>
      <ul style={{ maxHeight: "7rem", overflow: "auto" }}>
        {PRODUCTS.map((p) => (
          <li key={p.id} ref={(node) => { nodes.current.set(p.id, node); return () => nodes.current.delete(p.id); }}>{p.name}</li>
        ))}
      </ul>
    </>
  );
}

// 3. A value ref: the interval id. Changing it doesn't re-render (state would).
export function Stopwatch() {
  const [ms, setMs] = useState(0);
  const timer = useRef(null);
  const start = () => {
    if (timer.current) return;
    timer.current = setInterval(() => setMs((t) => t + 100), 100);
  };
  const stop = () => {
    clearInterval(timer.current);
    timer.current = null;
  };
  useEffect(() => stop, []); // clear on unmount
  return <p className="row"><strong>{(ms / 1000).toFixed(1)} s</strong><button type="button" onClick={start}>Start</button><button type="button" onClick={stop}>Stop</button></p>;
}

// 4. React 19: ref is a normal prop on function components
export function FancyInput({ ref, ...props }) {
  return <input ref={ref} className="fancy" {...props} />;
}

// 5. useImperativeHandle: expose a small API instead of the DOM node
export function CouponField({ ref }) {
  const input = useRef(null);
  useImperativeHandle(ref, () => ({
    focus: () => input.current.focus(),
    clear: () => { input.current.value = ""; },
  }), []);
  return <input ref={input} aria-label="Coupon code" placeholder="SAVE10" />;
}

// 6. Class components: createRef
export class ClassFocus extends Component {
  input = createRef();
  render() {
    return <p className="row"><input ref={this.input} aria-label="Class input" /><button type="button" onClick={() => this.input.current.focus()}>Focus (class)</button></p>;
  }
}
