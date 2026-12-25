import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import type { ReactNode } from "react";
import { failures, latency, resetServer, stats } from "../../src/data/api.ts";
import { shopApi } from "./shopApi.ts";
import { makeStore } from "./store.ts";
import { ProductReviews, ReviewForm, ReviewsPage } from "./Reviews.tsx";

beforeEach(() => {
  resetServer();
  latency.ms = 0;
});
afterEach(cleanup);
const renderWithStore = (ui: ReactNode) => render(<Provider store={makeStore()}>{ui}</Provider>); // a fresh cache per test
const reviewTexts = () => within(screen.getByRole("list", { name: "Reviews" })).getAllByRole("listitem").map((li) => li.textContent);

describe("shopApi", () => {
  it("defines the three endpoints", () => {
    expect(shopApi.reducerPath).toBe("shopApi");
    expect(Object.keys(shopApi.endpoints).sort()).toEqual(["addReview", "getProducts", "getReviews"]);
  });
});

describe("ProductReviews", () => {
  it("shows a loading message, then the reviews and their average", async () => {
    renderWithStore(<ProductReviews productId="lamp" />);
    expect(screen.getByRole("status").textContent).toBe("Loading reviews…");
    expect((await screen.findByRole("heading", { level: 2 })).textContent).toBe("Reviews (2)");
    expect(screen.getByText("Average 4.5 / 5")).toBeTruthy();
    expect(reviewTexts()).toEqual(["Nour: 5/5 · Perfect light for late study nights.", "Karim: 4/5 · Great, but the base is a little light."]);
  });
  it("says No reviews yet, and shows errors", async () => {
    renderWithStore(<ProductReviews productId="hub" />);
    expect(await screen.findByText("No reviews yet.")).toBeTruthy();
    cleanup();
    failures.next = true;
    renderWithStore(<ProductReviews productId="lamp" />);
    expect((await screen.findByRole("alert")).textContent).toBe("Server unavailable");
  });
  it("shares one cached request between components", async () => {
    renderWithStore(<><ProductReviews productId="lamp" /><ProductReviews productId="lamp" /></>);
    expect(await screen.findAllByRole("heading", { name: "Reviews (2)" })).toHaveLength(2);
    expect(stats.reviews).toBe(1);
  });
});

describe("ReviewForm", () => {
  it("posts a review; the tag makes the list refetch", async () => {
    const user = userEvent.setup();
    renderWithStore(<><ProductReviews productId="lamp" /><ReviewForm productId="lamp" /></>);
    await screen.findByRole("heading", { name: "Reviews (2)" });
    await user.type(screen.getByLabelText("Name"), "Mina");
    await user.selectOptions(screen.getByLabelText("Rating"), "3");
    await user.type(screen.getByLabelText("Review"), "Bright, but a bit loud fan.");
    await user.click(screen.getByRole("button", { name: "Post review" }));
    expect(await screen.findByRole("heading", { name: "Reviews (3)" })).toBeTruthy();
    expect(reviewTexts()[2]).toBe("Mina: 3/5 · Bright, but a bit loud fan.");
    expect(screen.getByText("Average 4.0 / 5")).toBeTruthy();
    expect((screen.getByLabelText("Name") as HTMLInputElement).value).toBe("");
  });
});

describe("ReviewsPage", () => {
  it("lists the products and shows the chosen product's reviews", async () => {
    const user = userEvent.setup();
    renderWithStore(<ReviewsPage />);
    const select = (await screen.findByLabelText("Product")) as HTMLSelectElement;
    expect(select.options).toHaveLength(6);
    expect(select.value).toBe("lamp");
    await screen.findByRole("heading", { name: "Reviews (2)" });
    await user.selectOptions(select, "keyboard");
    expect(await screen.findByRole("heading", { name: "Reviews (1)" })).toBeTruthy();
    expect(reviewTexts()).toEqual(["Salma: 5/5 · Quiet enough for the office."]);
  });
});
