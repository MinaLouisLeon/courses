import { act, fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PRODUCTS } from "../../src/data/products.ts";
import { hydrate, renderPage, safeJson } from "./ssr.tsx";

const data = { products: PRODUCTS.slice(0, 3), user: "Layla" };

afterEach(() => {
  document.body.innerHTML = "";
  delete window.__DATA__;
  vi.restoreAllMocks();
});

/** Loads the server's HTML into the page the way a browser would, and runs the inline data script. */
function loadDocument(html: string) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  document.body.innerHTML = doc.body.innerHTML;
  const inline = [...doc.querySelectorAll("script:not([src])")].map((s) => s.textContent).join(";");
  new Function(inline)();
  return document.getElementById("root")!;
}

describe("safeJson", () => {
  it("can't end the script element early", () => {
    const json = safeJson({ name: "</script><script>alert(1)</script>" });
    expect(json).not.toContain("</script>");
    expect(JSON.parse(json)).toEqual({ name: "</script><script>alert(1)</script>" });
  });

  it("escapes the line separators U+2028 and U+2029", () => {
    const json = safeJson({ text: "a\u2028b\u2029c" });
    expect(json).not.toMatch(/[\u2028\u2029]/);
    expect(JSON.parse(json)).toEqual({ text: "a\u2028b\u2029c" });
  });
});

describe("renderPage", () => {
  it("is a full document with the page already rendered inside #root", () => {
    const html = renderPage(data);
    expect(html.startsWith("<!doctype html>")).toBe(true);
    const root = new DOMParser().parseFromString(html, "text/html").getElementById("root")!;
    expect(root.querySelector("h1")?.textContent).toBe("Welcome, Layla");
    expect(root.querySelectorAll("li")).toHaveLength(3);
  });

  it("includes the data for hydration, safely, and the client script", () => {
    const html = renderPage({ ...data, user: "</script><b>x</b>" });
    const doc = new DOMParser().parseFromString(html, "text/html");
    expect(doc.querySelector('script[type="module"][src="/client.js"]')).not.toBeNull();
    expect(doc.querySelectorAll("b")).toHaveLength(0); // escaped everywhere: unescaped JSON would close the script and add a <b>
    const inline = doc.querySelector("script:not([src])")!.textContent!;
    expect(inline.startsWith("window.__DATA__=")).toBe(true);
  });
});

describe("hydrate", () => {
  it("keeps the server's DOM and makes it interactive, without hydration errors", async () => {
    const errors = vi.spyOn(console, "error");
    const root = loadDocument(renderPage(data));
    const heading = root.querySelector("h1");
    await act(async () => {
      hydrate(root);
    });
    expect(root.querySelector("h1")).toBe(heading); // the same element: attached, not re-created
    fireEvent.click(screen.getByRole("button", { name: "Add Glide M2 wireless mouse" }));
    expect(screen.getByRole("status", { name: "Cart" }).textContent).toBe("1");
    expect(errors).not.toHaveBeenCalled();
  });
});
