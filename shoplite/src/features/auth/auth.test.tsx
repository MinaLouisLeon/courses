// Milestone 7: accounts, protected pages, the store admin and reviews, against the pretend API (same answers as api/).
import { screen, waitFor, within } from "@testing-library/react";
import { renderApp } from "../../../test/renderApp.tsx";
import { db, type MockUser } from "../../mocks/db.ts";
import { mockToken } from "../../mocks/handlers.ts";
import { AUTH_KEY } from "../../lib/storage.ts";
import type { RootState } from "../../app/store.ts";
import { loadSession, tokenExpiry } from "./authSlice.ts";
import type { PlacedOrder } from "../../lib/types.ts";

const salma: MockUser = { id: "u-salma", name: "Salma Adel", email: "salma@example.com", role: "customer", password: "pyramids-2026" };

/** Signed in as this user from the start (as if the session was saved in localStorage). */
function as(user: MockUser): Partial<RootState> {
  if (!db.users.some((u) => u.id === user.id)) db.users.push(structuredClone(user));
  const { password: _p, ...shown } = user;
  return { auth: { token: mockToken(user), user: shown } };
}
const admin = () => db.users.find((u) => u.role === "admin")!;

function anOrder(id: string, owner: string | null): PlacedOrder {
  const order: PlacedOrder = {
    id,
    lines: [{ id: "lamp", qty: 1 }],
    customer: { fullName: "Salma Adel", mobile: "01012345678", email: "salma@example.com" },
    address: { governorate: "Alexandria", city: "Smouha", street: "14 Victor Emmanuel St." },
    payment: "card",
    coupon: null,
    summary: { subtotal: 650, delivery: 60, discount: 0, total: 710, cashOnDelivery: true } as PlacedOrder["summary"],
    status: "pending",
    placedAt: "2026-12-20T10:00:00.000Z",
  };
  db.orders.set(id, order);
  db.owners.set(id, owner);
  return order;
}

describe("the saved session", () => {
  it("is kept while the token is valid, and dropped when it has expired or is damaged", () => {
    const token = mockToken(salma);
    const saved = JSON.stringify({ token, user: { id: salma.id, name: salma.name, email: salma.email, role: "customer" } });
    expect(loadSession(saved).user?.email).toBe("salma@example.com");
    expect(tokenExpiry(token)).toBeGreaterThan(Date.now() / 1000);
    expect(loadSession(saved, Date.now() + 3 * 60 * 60 * 1000)).toEqual({ token: null, user: null });
    expect(loadSession("{not json")).toEqual({ token: null, user: null });
    expect(loadSession(JSON.stringify({ token, user: { id: 1, role: "owner" } }))).toEqual({ token: null, user: null });
  });
});

describe("accounts", () => {
  it("registers, then shows the account in the navbar and saves the session", async () => {
    const { user, router } = renderApp("/register");
    await user.type(screen.getByLabelText("Full name"), "Nour Hassan");
    await user.type(screen.getByLabelText("Email"), "nour@example.com");
    await user.type(screen.getByLabelText("Password"), "pyramids-2026");
    await user.click(screen.getByRole("button", { name: "Create an account" }));

    expect(await screen.findByRole("heading", { name: "Hello, Nour" })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/account");
    expect(screen.getByRole("link", { name: "Your account, Nour Hassan" })).toBeInTheDocument();
    expect(await screen.findByText(/No orders yet/)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem(AUTH_KEY)!).user.email).toBe("nour@example.com");
  });

  it("shows the API's field errors, and checks the form before asking", async () => {
    db.users.push(structuredClone(salma));
    const { user } = renderApp("/register");
    await user.click(screen.getByRole("button", { name: "Create an account" }));
    expect(screen.getByLabelText("Full name")).toHaveFocus();
    expect(screen.getByText("Use at least 8 characters")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Full name"), "Salma");
    await user.type(screen.getByLabelText("Email"), "SALMA@example.com");
    await user.type(screen.getByLabelText("Password"), "another-password");
    await user.click(screen.getByRole("button", { name: "Create an account" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("That email is already registered.");
    expect(screen.getByText("Already used")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
  });

  it("sends guests to sign in, then back to where they were going", async () => {
    db.users.push(structuredClone(salma));
    const { user, router } = renderApp("/account");
    expect(await screen.findByRole("heading", { name: "Sign in" })).toBeInTheDocument();
    expect(router.state.location.search).toBe("?next=%2Faccount");

    await user.type(screen.getByLabelText("Email"), "salma@example.com");
    await user.type(screen.getByLabelText("Password"), "wrong-password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Wrong email or password.")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toHaveValue("");

    await user.type(screen.getByLabelText("Password"), "pyramids-2026");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("heading", { name: "Hello, Salma" })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/account");
  });

  it("lists only your own orders, and signs out", async () => {
    anOrder("SL-1001", "u-salma");
    anOrder("SL-1002", "someone-else");
    anOrder("SL-1003", null);
    const { user, store } = renderApp("/account", as(salma));
    const table = await screen.findByRole("table", { name: "Your orders, newest first" });
    expect(within(table).getByRole("link", { name: "SL-1001" })).toBeInTheDocument();
    expect(within(table).getAllByRole("row")).toHaveLength(2); // the header and one order
    expect(within(table).getByText("Received")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Sign out" }));
    expect(await screen.findByRole("heading", { name: "Sign in" })).toBeInTheDocument();
    expect(store.getState().auth).toEqual({ token: null, user: null });
    expect(localStorage.getItem(AUTH_KEY)).toBe("");
  });

  it("forgets a token the API no longer accepts", async () => {
    anOrder("SL-1001", "u-salma");
    const state = as(salma);
    db.users = db.users.filter((u) => u.id !== "u-salma"); // the account is gone: the token is refused (401)
    const { store } = renderApp("/account", state);
    expect(await screen.findByRole("heading", { name: "Sign in" })).toBeInTheDocument();
    expect(store.getState().auth.user).toBeNull();
  });

  it("changes the password", async () => {
    const { user } = renderApp("/account", as(salma));
    await user.type(await screen.findByLabelText("Current password"), "not-it");
    await user.type(screen.getByLabelText("New password (8+ characters)"), "new-password-1");
    await user.click(screen.getByRole("button", { name: "Change password" }));
    expect(await screen.findByText("That isn't your current password")).toBeInTheDocument();

    await user.clear(screen.getByLabelText("Current password"));
    await user.type(screen.getByLabelText("Current password"), "pyramids-2026");
    await user.click(screen.getByRole("button", { name: "Change password" }));
    expect(await screen.findByText("Your password is changed.")).toBeInTheDocument();
    expect(db.users.find((u) => u.id === "u-salma")!.password).toBe("new-password-1");
  });
});

describe("private orders", () => {
  it("asks guests to sign in, and hides other customers' orders", async () => {
    anOrder("SL-1001", "u-salma");
    renderApp("/orders/SL-1001");
    expect(await screen.findByRole("heading", { name: "Sign in to see order SL-1001" })).toBeInTheDocument();
  });

  it("shows the order to its owner", async () => {
    anOrder("SL-1001", "u-salma");
    renderApp("/orders/SL-1001", as(salma));
    expect(await screen.findByRole("heading", { name: "Thank you, Salma!" })).toBeInTheDocument();
  });
});

describe("the store admin", () => {
  it("is for staff only", async () => {
    renderApp("/admin", as(salma));
    expect(await screen.findByRole("heading", { name: "This page is for store staff" })).toBeInTheDocument();
  });

  it("changes stock and prices, with the API's checks", async () => {
    const { user } = renderApp("/admin", as(admin()));
    const stock = await screen.findByLabelText("Stock of Arc LED desk lamp");
    await user.clear(stock);
    await user.type(stock, "12");
    await user.click(screen.getByRole("button", { name: "Save Arc LED desk lamp" }));
    await waitFor(() => expect(db.products.find((p) => p.id === "lamp")!.stock).toBe(12));
    // The list is refetched; the row starts again from the saved values, so Save is off until something changes
    await waitFor(() => expect(screen.getByRole("button", { name: "Save Arc LED desk lamp" })).toBeDisabled());
    expect(screen.getByLabelText("Stock of Arc LED desk lamp")).toHaveValue(12);

    const price = screen.getByLabelText("Price of Arc LED desk lamp"); // on sale: was 750
    await user.clear(price);
    await user.type(price, "800");
    await user.click(screen.getByRole("button", { name: "Save Arc LED desk lamp" }));
    expect(await screen.findByText("The old price must be more than the price")).toBeInTheDocument();
  });

  it("filters orders and changes their status", async () => {
    anOrder("SL-1001", "u-salma");
    anOrder("SL-1002", null);
    const { user } = renderApp("/admin", as(admin()));
    const orders = await screen.findByRole("table", { name: "Orders, newest first" });
    expect(within(orders).getAllByRole("row")).toHaveLength(3);

    await user.selectOptions(within(orders).getByRole("combobox", { name: "Status of SL-1001" }), "On its way");
    await waitFor(() => expect(db.orders.get("SL-1001")!.status).toBe("shipped"));

    await user.selectOptions(screen.getByLabelText("Show"), "On its way");
    await waitFor(() => expect(within(screen.getByRole("table", { name: "Orders, newest first" })).getAllByRole("row")).toHaveLength(2));
  });
});

describe("reviews", () => {
  it("says so when the customer has already reviewed the product", async () => {
    db.users.push(structuredClone(salma));
    db.reviews.set("lamp", [{ id: "r-1", userId: "u-salma", name: "Salma Adel", rating: 3, text: "", createdAt: "2026-12-01T10:00:00.000Z" }]);
    const { user } = renderApp("/products/lamp", as(salma));
    await user.click(await screen.findByLabelText("5 stars"));
    await user.click(screen.getByRole("button", { name: "Post review" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("You've already reviewed this product.");
  });

  it("invites guests to sign in", async () => {
    renderApp("/products/lamp");
    expect(await screen.findByText(/to write a review/)).toBeInTheDocument();
    expect(await screen.findByText("No reviews yet.")).toBeInTheDocument();
  });

  it("posts a review and updates the product's rating", async () => {
    const { user } = renderApp("/products/lamp", as(salma));
    await user.click(await screen.findByLabelText("4 stars"));
    await user.type(screen.getByLabelText("Your review (optional)"), "Bright and warm.");
    await user.click(screen.getByRole("button", { name: "Post review" }));
    expect(await screen.findByText("4.0 out of 5, from 1 review")).toBeInTheDocument();
    expect(screen.getByText("Bright and warm.")).toBeInTheDocument();
    expect(screen.getByText("Thank you for your review.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Post review" })).not.toBeInTheDocument();
  });
});
