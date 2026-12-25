import { FilterState, MiniCart, QuantityPicker, SnapshotGotcha } from "./StateExamples.jsx";

export function StateDemo() {
  return (
    <div className="cols">
      <div className="card"><h3>useState</h3><QuantityPicker max={5} /></div>
      <div className="card"><h3>A snapshot per render</h3><SnapshotGotcha /></div>
      <div className="card"><h3>Derived values</h3><FilterState /></div>
      <div className="card"><h3>Lifting state up</h3><MiniCart /></div>
    </div>
  );
}
