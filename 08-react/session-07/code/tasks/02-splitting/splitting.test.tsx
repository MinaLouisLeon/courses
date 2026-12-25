import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LazyImage } from "./LazyImage.tsx";
import { loads } from "./loaders.ts";
import { ProductPage } from "./ProductPage.tsx";

afterEach(cleanup);

describe("ProductPage", () => {
  it("doesn't load the reviews code until it's needed", () => {
    render(<ProductPage />);
    expect(loads.reviews).toBe(0);
    expect(screen.queryByRole("heading", { name: "Reviews" })).toBeNull();
  });

  it("starts loading when the pointer enters the button, or it gets the focus", () => {
    render(<ProductPage />);
    const before = loads.reviews;
    fireEvent.pointerEnter(screen.getByRole("button", { name: "Show reviews" }));
    expect(loads.reviews).toBeGreaterThan(before);
    const afterHover = loads.reviews;
    fireEvent.focus(screen.getByRole("button", { name: "Show reviews" }));
    expect(loads.reviews).toBeGreaterThan(afterHover);
  });

  it("shows a fallback, then the reviews, after a click", async () => {
    render(<ProductPage />);
    fireEvent.click(screen.getByRole("button", { name: "Show reviews" }));
    expect(screen.getByRole("status").textContent).toBe("Loading reviews…");
    expect(await screen.findByRole("heading", { name: "Reviews" })).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
  });
});

// A pretend IntersectionObserver: the test decides when the element "scrolls into view"
class FakeObserver {
  static instances: FakeObserver[] = [];
  observed: Element[] = [];
  disconnected = false;
  constructor(
    public callback: IntersectionObserverCallback,
    public options?: IntersectionObserverInit,
  ) {
    FakeObserver.instances.push(this);
  }
  observe(el: Element) {
    this.observed.push(el);
  }
  unobserve() {}
  disconnect() {
    this.disconnected = true;
  }
  takeRecords() {
    return [];
  }
  enter() {
    const entries = this.observed.map((target) => ({ target, isIntersecting: true }) as IntersectionObserverEntry);
    act(() => this.callback(entries, this as unknown as IntersectionObserver));
  }
}

describe("LazyImage", () => {
  beforeEach(() => {
    FakeObserver.instances = [];
    vi.stubGlobal("IntersectionObserver", FakeObserver);
  });
  afterEach(() => vi.unstubAllGlobals());

  const props = { src: "/images/products/lamp-400.jpg", alt: "Arc LED desk lamp", width: 400, height: 300 };

  it("shows a placeholder and watches it with a 200px margin", () => {
    const { container } = render(<LazyImage {...props} />);
    expect(screen.queryByRole("img")).toBeNull();
    const live = FakeObserver.instances.filter((o) => !o.disconnected);
    expect(live).toHaveLength(1);
    expect(live[0].observed[0]).toBe(container.querySelector(".placeholder"));
    expect(live[0].options?.rootMargin).toBe("200px");
  });

  it("renders the image once it's in view, and stops observing", () => {
    render(<LazyImage {...props} />);
    const observer = FakeObserver.instances.find((o) => !o.disconnected)!;
    observer.enter();
    const img = screen.getByRole("img", { name: "Arc LED desk lamp" });
    expect(img.getAttribute("src")).toBe(props.src);
    expect(img.getAttribute("loading")).toBe("lazy");
    expect(img.getAttribute("width")).toBe("400");
    expect(FakeObserver.instances.every((o) => o.disconnected)).toBe(true);
  });

  it("disconnects when it unmounts before being seen", () => {
    const { unmount } = render(<LazyImage {...props} />);
    unmount();
    expect(FakeObserver.instances.length).toBeGreaterThan(0);
    expect(FakeObserver.instances.every((o) => o.disconnected)).toBe(true);
  });
});
