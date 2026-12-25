// Performance techniques, measured with a render counter (renderLog.ts).
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { makeCatalogue } from "./catalogue.ts";
import { PageAfter, PageBefore } from "./Colocation.tsx";
import { DeferredSearch } from "./DeferredSearch.tsx";
import { QuantityList } from "./Keys.tsx";
import { ReportsPage } from "./LazyReport.tsx";
import { RowsAfter, RowsBefore } from "./MemoRows.tsx";
import { renderLog, resetRenderLog } from "./renderLog.ts";

const items = makeCatalogue(50);
beforeEach(() => resetRenderLog());

describe("colocating state", () => {
  it.each([
    [PageBefore, 1 + 5],
    [PageAfter, 1],
  ])("%o: typing a 5-letter note renders the grid %i times", async (Page, grids) => {
    const user = userEvent.setup();
    render(<Page items={items} />);
    await user.type(screen.getByRole("textbox", { name: "Gift note" }), "Eid!!");
    expect(renderLog.ProductGrid).toBe(grids);
  });
});

describe("memo and stable callbacks", () => {
  it.each([
    [RowsBefore, 50 + 50],
    [RowsAfter, 50 + 1],
  ])("%o: toggling one favourite renders rows %i times in total", async (Rows, rows) => {
    const user = userEvent.setup();
    render(<Rows items={items} />);
    await user.click(screen.getByRole("button", { name: "Favourite Hub 5" }));
    expect(screen.getByRole("button", { name: "Favourite Hub 5" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(renderLog.Row).toBe(rows);
  });
});

describe("keys", () => {
  const three = makeCatalogue(3); // Cable 1 (100), Charger 2 (137), Stand 3 (174)
  const reversed = [...three].reverse();

  it.each([
    ["index", "the quantity stays in the first row, now another product", ""],
    ["id", "the quantity moves with its product", "2"],
  ] as const)("key by %s: %s", async (keyBy, _what, expected) => {
    const user = userEvent.setup();
    render(<QuantityList items={reversed} keyBy={keyBy} />);
    await user.type(screen.getByRole("spinbutton", { name: "Quantity of Stand 3" }), "2");
    await user.click(screen.getByRole("button", { name: "Cheapest first" }));
    expect(screen.getByRole("spinbutton", { name: "Quantity of Stand 3" })).toHaveValue(
      expected === "" ? null : 2,
    );
  });
});

describe("code splitting", () => {
  it("loads the report only when it's opened", async () => {
    const user = userEvent.setup();
    render(<ReportsPage />);
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Show the sales report" }));
    expect(await screen.findByRole("table", { name: "Sales this week" })).toBeInTheDocument();
  });
});

describe("useDeferredValue", () => {
  it("the results catch up with the input", async () => {
    const user = userEvent.setup();
    const catalogue = makeCatalogue(2000);
    const expected = catalogue.filter((item) => item.name.toLowerCase().includes("lamp 1")).length;
    render(<DeferredSearch items={catalogue} />);
    await user.type(screen.getByRole("searchbox", { name: "Search" }), "lamp 1");
    expect(screen.getByRole("searchbox")).toHaveValue("lamp 1");
    expect(await screen.findByText(`${expected} results`)).toBeInTheDocument();
  });
});
