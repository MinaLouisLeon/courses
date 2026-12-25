// npm run dev: every example side by side, to try during the session. Open React DevTools too.
import { useState, type ReactNode } from "react";
import Messy from "./01-style/messy.tsx";
import { DeliveryNote } from "./01-style/DeliveryNote.tsx";
import * as Tabs from "./02-structure/Tabs.tsx";
import { ProductSearch } from "./02-structure/products/ProductSearch.tsx";
import { QuantityDerived, QuantityWithEffect } from "./03-state/Derived.tsx";
import { CartProvider } from "./03-state/CartProvider.tsx";
import { useCart, useCartDispatch } from "./03-state/useCart.ts";
import { itemCount, subtotal } from "./03-state/cartReducer.ts";
import { makeCatalogue } from "./04-performance/catalogue.ts";
import { PageAfter, PageBefore } from "./04-performance/Colocation.tsx";
import { RowsAfter, RowsBefore } from "./04-performance/MemoRows.tsx";
import { QuantityList } from "./04-performance/Keys.tsx";
import { ReportsPage } from "./04-performance/LazyReport.tsx";
import { DeferredSearch } from "./04-performance/DeferredSearch.tsx";
import { renderLog, resetRenderLog } from "./04-performance/renderLog.ts";

const lines = [
  { id: "lamp", name: "Desk lamp", price: 650, qty: 1 },
  { id: "hub", name: "USB-C hub", price: 900, qty: 2 },
];
const small = makeCatalogue(30);
const large = makeCatalogue(20_000);

function Pair({
  left,
  right,
  leftTitle,
  rightTitle,
}: {
  left: ReactNode;
  right: ReactNode;
  leftTitle: string;
  rightTitle: string;
}) {
  return (
    <div className="pair">
      <section>
        <h3>{leftTitle}</h3>
        {left}
      </section>
      <section>
        <h3>{rightTitle}</h3>
        {right}
      </section>
    </div>
  );
}

function RenderCounts() {
  const [snapshot, setSnapshot] = useState<string>("(press Refresh after trying an example)");
  return (
    <p className="counts">
      Renders: {snapshot}{" "}
      <button type="button" onClick={() => setSnapshot(JSON.stringify(renderLog))}>
        Refresh
      </button>{" "}
      <button type="button" onClick={() => (resetRenderLog(), setSnapshot("{}"))}>
        Reset
      </button>
    </p>
  );
}

function CartDemo() {
  const cart = useCart();
  const dispatch = useCartDispatch();
  const lamp = { id: "lamp", name: "Desk lamp", price: 650 };
  return (
    <p>
      <button type="button" onClick={() => dispatch({ type: "added", product: lamp })}>
        Add a lamp
      </button>{" "}
      <button type="button" onClick={() => dispatch({ type: "cleared" })}>
        Empty the cart
      </button>{" "}
      {itemCount(cart)} items, {subtotal(cart)} EGP
    </p>
  );
}

export function App() {
  return (
    <>
      <h1>Code style, patterns and best practices</h1>
      <Tabs.Root defaultValue="style">
        <Tabs.List label="Examples">
          <Tabs.Tab value="style">01 Style</Tabs.Tab>
          <Tabs.Tab value="structure">02 Structure</Tabs.Tab>
          <Tabs.Tab value="state">03 State</Tabs.Tab>
          <Tabs.Tab value="performance">04 Performance</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="style">
          <Pair
            leftTitle="messy.tsx"
            left={<Messy gov="Giza" items={lines} />}
            rightTitle="DeliveryNote.tsx"
            right={<DeliveryNote governorate="Giza" lines={lines} />}
          />
          <p>
            Same behaviour. Compare the source files, then run npx eslint --no-ignore
            examples/01-style/lint-findings.tsx.
          </p>
        </Tabs.Panel>

        <Tabs.Panel value="structure">
          <p>
            These tabs are the compound component from 02-structure/Tabs.tsx (try the arrow keys).
          </p>
          <ProductSearch />
        </Tabs.Panel>

        <Tabs.Panel value="state">
          <Pair
            leftTitle="Total copied by an effect"
            left={<QuantityWithEffect />}
            rightTitle="Total derived during render"
            right={<QuantityDerived />}
          />
          <h3>Context + reducer</h3>
          <CartProvider>
            <CartDemo />
          </CartProvider>
        </Tabs.Panel>

        <Tabs.Panel value="performance">
          <RenderCounts />
          <Pair
            leftTitle="State in the page"
            left={<PageBefore items={small} />}
            rightTitle="State moved down"
            right={<PageAfter items={small} />}
          />
          <Pair
            leftTitle="New callbacks, no memo"
            left={<RowsBefore items={small} />}
            rightTitle="memo + useCallback"
            right={<RowsAfter items={small} />}
          />
          <Pair
            leftTitle="Keyed by index"
            left={<QuantityList items={small.slice(0, 5)} keyBy="index" />}
            rightTitle="Keyed by id"
            right={<QuantityList items={small.slice(0, 5)} keyBy="id" />}
          />
          <h3>Code splitting</h3>
          <ReportsPage />
          <h3>useDeferredValue (20,000 items)</h3>
          <DeferredSearch items={large} />
        </Tabs.Panel>
      </Tabs.Root>
    </>
  );
}
