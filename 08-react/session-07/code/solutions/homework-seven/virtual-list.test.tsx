import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { makeCatalogue } from "../../src/data/catalogue.ts";
import { VirtualList, visibleRange } from "./VirtualList.tsx";

afterEach(cleanup);

const ITEMS = makeCatalogue(2000);

function renderList() {
  return render(
    <VirtualList items={ITEMS} rowHeight={40} height={400} label="Catalogue" getKey={(p) => p.id} renderRow={(p) => p.name} />,
  );
}
const rows = () => within(screen.getByRole("list", { name: "Catalogue" })).getAllByRole("listitem");

describe("visibleRange", () => {
  it("covers the visible rows plus the overscan, inside the list", () => {
    expect(visibleRange(0, 400, 40, 2000, 3)).toEqual({ start: 0, end: 13 });
    expect(visibleRange(4000, 400, 40, 2000, 3)).toEqual({ start: 97, end: 113 });
    expect(visibleRange(79_600, 400, 40, 2000, 3)).toEqual({ start: 1987, end: 2000 });
    expect(visibleRange(0, 400, 40, 5, 3)).toEqual({ start: 0, end: 5 });
  });
});

describe("VirtualList", () => {
  it("renders only the rows that can be seen (plus 3 overscan by default)", () => {
    renderList();
    expect(rows()).toHaveLength(13);
    expect(rows()[0].textContent).toBe(ITEMS[0].name);
  });

  it("is as tall as every row, so the scrollbar is right", () => {
    renderList();
    expect(screen.getByRole("list", { name: "Catalogue" }).style.height).toBe("80000px");
  });

  it("positions each row at index × rowHeight", () => {
    renderList();
    expect(rows()[5].style.top).toBe("200px");
    expect(rows()[5].style.position).toBe("absolute");
  });

  it("shows other rows when the viewport scrolls", () => {
    renderList();
    const viewport = screen.getByTestId("viewport");
    expect(viewport.style.height).toBe("400px");
    viewport.scrollTop = 4000;
    fireEvent.scroll(viewport);
    expect(rows()).toHaveLength(16);
    expect(rows()[0].textContent).toBe(ITEMS[97].name);
    expect(rows()[3].style.top).toBe("4000px");
  });

  it("tells assistive technology the size of the whole list", () => {
    renderList();
    expect(rows()[0].getAttribute("aria-setsize")).toBe("2000");
    expect(rows()[0].getAttribute("aria-posinset")).toBe("1");
  });
});
