import { FilteredList, KeyComparison, KeyReset, SpecList } from "./Lists.jsx";

export function ListsDemo() {
  return (
    <div className="cols">
      <div className="card"><h3>filter() and map()</h3><FilteredList /></div>
      <div className="card"><h3>Index keys or ids?</h3><KeyComparison /></div>
      <div className="card"><h3>A keyed Fragment</h3><SpecList /></div>
      <div className="card"><h3>A key resets state</h3><KeyReset /><p className="hint">Change the product: the counter starts again at 0.</p></div>
    </div>
  );
}
