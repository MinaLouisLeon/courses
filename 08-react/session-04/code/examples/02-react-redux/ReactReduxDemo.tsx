// react-redux connects the store to components: <Provider>, useSelector, useDispatch (and the old connect()).
import { useState } from "react";
import { connect, Provider, useDispatch, useSelector } from "react-redux";
import { formatEGP, PRODUCTS } from "../../src/data/products.ts";
import { itemAdded, makeClassicStore, selectCount, selectTotal, type ClassicState } from "../01-classic/classicStore.ts";

// Hooks: read with useSelector (re-renders only when the selected value changes), write with useDispatch
function AddButtons() {
  const dispatch = useDispatch();
  return (
    <ul>
      {PRODUCTS.slice(0, 4).map((p) => (
        <li key={p.id}>{p.name} <button type="button" onClick={() => dispatch(itemAdded(p.id))}>Add</button></li>
      ))}
    </ul>
  );
}

function CartBadge() {
  const count = useSelector(selectCount);
  const total = useSelector(selectTotal);
  return <p className="badge">Hooks: {count} items · {formatEGP(total)}</p>;
}

// The same badge with connect(), the API before hooks (still in older codebases)
function CartBadgeView({ count, onClear }: { count: number; onClear: () => void }) {
  return <p className="badge">connect(): {count} items <button type="button" onClick={onClear}>Clear</button></p>;
}
const ConnectedCartBadge = connect(
  (state: ClassicState) => ({ count: selectCount(state) }), // mapStateToProps
  (dispatch) => ({ onClear: () => dispatch({ type: "cart/cleared" }) }), // mapDispatchToProps
)(CartBadgeView);

export function ReactReduxDemo() {
  const [store] = useState(makeClassicStore);
  return (
    // Provider makes the store available to every component below it
    <Provider store={store}>
      <div className="cols">
        <div><h2>Products</h2><AddButtons /></div>
        <div><h2>Badges</h2><CartBadge /><ConnectedCartBadge /></div>
      </div>
    </Provider>
  );
}
