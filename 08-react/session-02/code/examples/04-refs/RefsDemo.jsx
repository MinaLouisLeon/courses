import { useRef } from "react";
import { ClassFocus, CouponField, FancyInput, ScrollToProduct, SearchFocus, Stopwatch } from "./Refs.jsx";

export function RefsDemo() {
  const fancy = useRef(null);
  const coupon = useRef(null);
  return (
    <div className="cols">
      <div className="card"><h3>A DOM ref</h3><SearchFocus /><ClassFocus /></div>
      <div className="card"><h3>Callback refs</h3><ScrollToProduct /></div>
      <div className="card"><h3>A value ref</h3><Stopwatch /></div>
      <div className="card">
        <h3>ref as a prop</h3>
        <p className="row"><FancyInput ref={fancy} aria-label="Fancy" /><button type="button" onClick={() => fancy.current.select()}>Select</button></p>
        <h3>useImperativeHandle</h3>
        <p className="row"><CouponField ref={coupon} /><button type="button" onClick={() => coupon.current.focus()}>Focus</button><button type="button" onClick={() => coupon.current.clear()}>Clear</button></p>
      </div>
    </div>
  );
}
