// useId, the previous value, a ref that counts renders (see the console), useLayoutEffect.
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

function EmailField() {
  const id = useId(); // unique and stable, and the same on the server and in the browser
  return (
    <div className="card">
      <h2 className="h6">useId</h2>
      <label htmlFor={`${id}-email`}>Email</label>{" "}
      <input id={`${id}-email`} type="email" aria-describedby={`${id}-hint`} />
      <p id={`${id}-hint`} className="hint">We send the receipt here. (id = {id})</p>
    </div>
  );
}

/** The value from before the last change. Adjusting state during render, the way the React docs recommend. */
function usePrevious<T>(value: T): T | undefined {
  const [current, setCurrent] = useState(value);
  const [previous, setPrevious] = useState<T | undefined>(undefined);
  if (value !== current) {
    // React re-renders straight away with the new state, before the browser paints
    setPrevious(current);
    setCurrent(value);
  }
  return previous;
}

function RenderCount() {
  const renders = useRef(0); // a ref keeps a value between renders without causing one
  useEffect(() => {
    renders.current++;
    console.log(`PriceChange rendered ${renders.current} time(s)`);
  });
  return null;
}

function PriceChange() {
  const [price, setPrice] = useState(650);
  const previous = usePrevious(price);
  return (
    <div className="card">
      <RenderCount />
      <h2 className="h6">The previous value</h2>
      <p className="price">{price} EGP {previous !== undefined && previous !== price && <del>{previous} EGP</del>}</p>
      <button type="button" onClick={() => setPrice((p) => p - 50)}>Discount 50 EGP</button>
    </div>
  );
}

function Measured() {
  const [text, setText] = useState("Free delivery");
  const box = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState(0);
  // Runs after React changes the DOM but BEFORE the browser paints: measure and adjust without a flicker
  useLayoutEffect(() => {
    setWidth(box.current!.getBoundingClientRect().width);
  }, [text]);
  return (
    <div className="card">
      <h2 className="h6">useLayoutEffect</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Label text" />
      <p><span ref={box} className="measure">{text}</span></p>
      <p className="hint">Width: {Math.round(width)}px</p>
    </div>
  );
}

export function MoreHooksDemo() {
  return (
    <div className="cols">
      <EmailField />
      <PriceChange />
      <Measured />
    </div>
  );
}
