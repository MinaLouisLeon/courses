// Three ways to read a context, reading two at once, and who re-renders when a value changes.
import { memo, use, useContext, useState } from "react";
import { countRender, renderCounts } from "../../src/perf/renderCount.ts";
import { CurrencyContext, UserContext, useUser } from "./contexts.ts";

function WithHook() {
  countRender("hook");
  const user = useContext(UserContext); // the usual way
  return <p>useContext: {user?.name ?? "nobody"} <span className="count">{renderCounts.hook}</span></p>;
}

function WithUse({ show }: { show: boolean }) {
  if (!show) return null;
  countRender("use");
  const user = use(UserContext); // React 19: may come after an early return or inside an if
  return <p>use(): {user?.name ?? "nobody"} <span className="count">{renderCounts.use}</span></p>;
}

function WithConsumer() {
  // The old render-prop API: still works, rarely needed
  return <UserContext.Consumer>{(user) => <p>Consumer: {user?.name ?? "nobody"}</p>}</UserContext.Consumer>;
}

function PriceLine() {
  countRender("price");
  const user = useContext(UserContext);
  const currency = useContext(CurrencyContext); // as many contexts as you need
  return <p>{user ? `${user.name} pays` : "Price"}: {currency === "EGP" ? "650 EGP" : "13 USD"} <span className="count">{renderCounts.price}</span></p>;
}

// memo doesn't stop context: a memo component that READS a context still re-renders when the value changes
const MemoReader = memo(function MemoReader() {
  countRender("memoReader");
  const user = useContext(UserContext);
  return <p>memo + useContext: {user?.name ?? "nobody"} <span className="count">{renderCounts.memoReader}</span></p>;
});

// ...but a memo component that doesn't read it is skipped
const MemoBystander = memo(function MemoBystander() {
  countRender("bystander");
  return <p>memo, no context: <span className="count">{renderCounts.bystander}</span></p>;
});

function Greeting() {
  const user = useUser(); // throws if there's no signed-in user above it
  return <p>Welcome back, {user.name}!</p>;
}

export function ConsumingDemo() {
  const [name, setName] = useState("Layla");
  const [currency, setCurrency] = useState<"EGP" | "USD">("EGP");
  return (
    <div className="cols">
      <div className="card">
        <p className="row">
          <label>User <input value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>
            Currency{" "}
            <select value={currency} onChange={(e) => setCurrency(e.target.value as "EGP" | "USD")}>
              <option>EGP</option>
              <option>USD</option>
            </select>
          </label>
        </p>
        <UserContext value={name ? { name } : null}>
          <CurrencyContext value={currency}>
            <WithHook />
            <WithUse show />
            <WithConsumer />
            <PriceLine />
            <MemoReader />
            <MemoBystander />
            {name && <Greeting />}
          </CurrencyContext>
        </UserContext>
        <p className="hint">Type a name: every reader re-renders (yellow counts); the memo bystander doesn't.</p>
      </div>
    </div>
  );
}
