// Applying a coupon at checkout (capstone reference build, docs/requirements/coupons.md), against the pretend API,
// which answers like api/src/routes/coupons.ts. Test names carry the criterion IDs for npm run trace.
import { screen, waitFor } from "@testing-library/react";
import type { UserEvent } from "@testing-library/user-event";
import { renderApp, withCart } from "../../../test/renderApp.tsx";
import { db } from "../../mocks/db.ts";
import { checkoutSummary, couponDiscount, findCoupon, STARTER_COUPONS } from "../../lib/checkout.ts";

const couponField = () => screen.getByLabelText("Coupon (optional)");

async function apply(user: UserEvent, code: string) {
  await user.clear(await screen.findByLabelText("Coupon (optional)"));
  await user.type(couponField(), code);
  await user.click(screen.getByRole("button", { name: "Apply" }));
}

async function fillIn(user: UserEvent) {
  await user.type(await screen.findByLabelText("Full name"), "Salma Adel");
  await user.type(screen.getByLabelText("Mobile number"), "010 1234 5678");
  await user.selectOptions(screen.getByLabelText("Governorate"), "Gharbia");
  await user.type(screen.getByLabelText("City or area"), "Tanta");
  await user.type(screen.getByLabelText("Street and building"), "5 El Bahr Street");
  await user.click(screen.getByLabelText(/I agree/));
}

const coupon = (code: string) => db.coupons.find((c) => c.code === code)!;

describe("the discount arithmetic", () => {
  const starter = (code: string) => findCoupon(STARTER_COUPONS, code);

  it("[CPN-03] gives the same results with the seeded starter coupons", () => {
    expect(couponDiscount(starter("WELCOME10"), 1055)).toBe(106);
    expect(couponDiscount(starter("SAVE200"), 999)).toBe(0);
    expect(couponDiscount(starter("SAVE200"), 1000)).toBe(200);
    expect(checkoutSummary({ subtotal: 500, governorate: "Aswan", coupon: starter("FREESHIP") }).delivery).toBe(0);
  });

  it("[CPN-07] never takes off more than the subtotal", () => {
    const big = { code: "BIG500", kind: "fixed" as const, value: 500, minSubtotal: 0 };
    expect(couponDiscount(big, 350)).toBe(350);
    expect(checkoutSummary({ subtotal: 350, governorate: null, coupon: big })).toMatchObject({ discount: 350, total: 0 });
  });
});

describe("applying a coupon at checkout", () => {
  it("[CPN-04] finds a code in any letter case and shows the saving", async () => {
    const { user } = renderApp("/checkout", withCart([{ id: "mouse", qty: 2 }]));
    await apply(user, " welcome10 ");
    expect(await screen.findByText("WELCOME10 applied: 10% off.")).toBeInTheDocument();
    expect(couponField()).toHaveAccessibleDescription("WELCOME10 applied: 10% off.");
    expect(screen.getByText("−70 EGP")).toBeInTheDocument();
    expect(screen.getByTestId("total")).toHaveTextContent("630 EGP");
  });

  it("[CPN-05] [CHK-07] answers unknown and switched-off codes the same way", async () => {
    coupon("SAVE200").active = false;
    const { user } = renderApp("/checkout", withCart([{ id: "mouse", qty: 3 }]));
    for (const code of ["HALFPRICE", "SAVE200"]) {
      await apply(user, code);
      expect(await screen.findByText("This coupon doesn't exist.")).toBeInTheDocument();
      expect(couponField()).toHaveAccessibleDescription("This coupon doesn't exist.");
      expect(screen.queryByText("Discount")).not.toBeInTheDocument();
    }
  });

  it("[CPN-06] says when a coupon has expired or been used up", async () => {
    db.coupons.unshift(
      { code: "OLDSALE", kind: "fixed", value: 50, minSubtotal: 0, active: true, expiresAt: "2026-01-01T00:00:00.000Z", maxUses: null, uses: 0, createdAt: "2025-12-01T00:00:00.000Z" },
      { code: "LAST1", kind: "fixed", value: 50, minSubtotal: 0, active: true, expiresAt: null, maxUses: 1, uses: 1, createdAt: "2026-12-01T00:00:00.000Z" },
    );
    const { user } = renderApp("/checkout", withCart([{ id: "mouse", qty: 1 }]));
    await apply(user, "oldsale");
    expect(await screen.findByText("This coupon has expired.")).toBeInTheDocument();
    await apply(user, "last1");
    expect(await screen.findByText("This coupon has been used up.")).toBeInTheDocument();
  });

  it("says how much more to spend below the coupon's minimum, and applies it once reached", async () => {
    const { user } = renderApp("/checkout", withCart([{ id: "mouse", qty: 2 }]));
    await apply(user, "SAVE200");
    expect(await screen.findByText("SAVE200 applied: 200 EGP off on orders from 1,000 EGP. Add 300 EGP more to use it.")).toBeInTheDocument();
    expect(screen.queryByText("Discount")).not.toBeInTheDocument();
  });

  it("applies with Enter instead of placing the order, and forgets the coupon when the code changes", async () => {
    const { user } = renderApp("/checkout", withCart([{ id: "mouse", qty: 2 }]));
    await user.type(await screen.findByLabelText("Coupon (optional)"), "welcome10{Enter}");
    expect(await screen.findByText("WELCOME10 applied: 10% off.")).toBeInTheDocument();
    expect(screen.queryByText(/Please fix/)).not.toBeInTheDocument();
    await user.type(couponField(), "X");
    expect(screen.queryByText(/applied/)).not.toBeInTheDocument();
    expect(screen.getByTestId("total")).toHaveTextContent("700 EGP");
  });

  it("won't place an order with a code that wasn't applied", async () => {
    const { user } = renderApp("/checkout", withCart([{ id: "mouse", qty: 1 }]));
    await fillIn(user);
    await user.type(couponField(), "WELCOME10");
    await user.click(screen.getByRole("button", { name: /Place order/ }));
    expect(screen.getByText("Select Apply to use this coupon, or clear the field.")).toBeInTheDocument();
    expect(couponField()).toHaveFocus();
    expect(db.orders.size).toBe(0);
  });

  it("[CPN-08] places the order with the coupon and counts one use", async () => {
    const { user } = renderApp("/checkout", withCart([{ id: "mouse", qty: 2 }]));
    await fillIn(user);
    await apply(user, "welcome10");
    await screen.findByText("WELCOME10 applied: 10% off.");
    await user.click(screen.getByRole("button", { name: "Place order · 715 EGP" }));
    expect(await screen.findByRole("heading", { name: "Thank you, Salma!" })).toBeInTheDocument();
    expect(db.orders.get("SL-1001")).toMatchObject({ coupon: "WELCOME10", summary: { discount: 70, total: 715 } });
    expect(coupon("WELCOME10").uses).toBe(1);
  });

  it("[CPN-09] shows the server's answer when the last use went to someone else", async () => {
    db.coupons.unshift({ code: "LAST1", kind: "fixed", value: 50, minSubtotal: 0, active: true, expiresAt: null, maxUses: 1, uses: 0, createdAt: "2026-12-01T00:00:00.000Z" });
    const { user, store } = renderApp("/checkout", withCart([{ id: "mouse", qty: 1 }]));
    await fillIn(user);
    await apply(user, "LAST1");
    await screen.findByText("LAST1 applied: 50 EGP off.");
    coupon("LAST1").uses = 1; // another customer's order took it
    await user.click(screen.getByRole("button", { name: /Place order/ }));
    expect(await screen.findByText("This coupon has been used up.")).toBeInTheDocument();
    expect(screen.queryByText(/applied/)).not.toBeInTheDocument();
    expect(db.products.find((p) => p.id === "mouse")!.stock).toBe(42);
    await waitFor(() => expect(store.getState().cart.lines).toHaveLength(1));
  });
});
