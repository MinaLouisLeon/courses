import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { failures, latency, type Review } from "./api.ts";
import { Reviews } from "./Reviews.tsx";

const INITIAL: Review[] = [{ id: "r1", author: "Nour", rating: 5, text: "Perfect light for late study nights." }];

beforeEach(() => {
  latency.ms = 150;
  failures.next = false;
});
afterEach(cleanup);

async function fill(user: ReturnType<typeof userEvent.setup>, { author = "Karim", rating = "4", text = "Great, but the base is a little light." } = {}) {
  if (author) await user.type(screen.getByLabelText("Name"), author);
  if (rating) await user.selectOptions(screen.getByLabelText("Rating"), rating);
  if (text) await user.type(screen.getByLabelText("Review"), text);
}
const items = () => within(screen.getByRole("list", { name: "Reviews" })).getAllByRole("listitem");

describe("Reviews", () => {
  it("lists the existing reviews with an accessible star rating", () => {
    render(<Reviews initial={INITIAL} />);
    expect(items()).toHaveLength(1);
    expect(within(items()[0]).getByLabelText("5 out of 5 stars")).toBeTruthy();
  });

  it("explains every invalid field, linked to it, without posting", async () => {
    const user = userEvent.setup();
    render(<Reviews initial={INITIAL} />);
    await fill(user, { author: "", rating: "", text: "Short" });
    await user.click(screen.getByRole("button", { name: "Post review" }));
    expect(await screen.findByText("Enter your name.")).toBeTruthy();
    expect(screen.getByLabelText("Rating")).toHaveAccessibleDescription("Choose a rating.");
    expect(screen.getByLabelText("Review")).toHaveAttribute("aria-invalid", "true");
    expect(items()).toHaveLength(1);
  });

  it("shows the new review at once, marked as posting, with a disabled button", async () => {
    const user = userEvent.setup();
    render(<Reviews initial={INITIAL} />);
    await fill(user);
    await user.click(screen.getByRole("button", { name: "Post review" }));
    expect(await screen.findByRole("button", { name: "Posting…" })).toBeDisabled();
    expect(items()[0].textContent).toContain("Karim: Great, but the base is a little light. (posting…)");
    expect(items()[0]).toHaveAttribute("aria-busy", "true");
  });

  it("keeps the review when the server saves it, and thanks the user", async () => {
    const user = userEvent.setup();
    render(<Reviews initial={INITIAL} />);
    await fill(user);
    await user.click(screen.getByRole("button", { name: "Post review" }));
    expect(await screen.findByRole("status")).toHaveTextContent("Thanks! Your review is posted.");
    expect(items()).toHaveLength(2);
    expect(items()[0].textContent).not.toContain("posting");
    expect(screen.getByRole("button", { name: "Post review" })).toBeEnabled();
  });

  it("removes the optimistic review and shows the error when posting fails", async () => {
    failures.next = true;
    const user = userEvent.setup();
    render(<Reviews initial={INITIAL} />);
    await fill(user);
    await user.click(screen.getByRole("button", { name: "Post review" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("We couldn't post your review. Please try again.");
    await waitFor(() => expect(items()).toHaveLength(1));
  });
});
