// Store admin → Coupons (capstone reference build, docs/requirements/coupons.md), against the pretend API.
import { screen, waitFor, within } from "@testing-library/react";
import { renderApp } from "../../../test/renderApp.tsx";
import { db, type MockUser } from "../../mocks/db.ts";
import { mockToken } from "../../mocks/handlers.ts";
import type { RootState } from "../../app/store.ts";

function asAdmin(): Partial<RootState> {
  const admin = db.users.find((u) => u.role === "admin")! as MockUser;
  const { password: _p, ...shown } = admin;
  return { auth: { token: mockToken(admin), user: shown } };
}
const table = () => screen.findByRole("table", { name: "Coupons, newest first, with how many orders used each" });
const coupon = (code: string) => db.coupons.find((c) => c.code === code);

describe("store admin: coupons", () => {
  it("[CPN-01] creates a coupon, shown first with 0 uses and its end date", async () => {
    const { user } = renderApp("/admin", asAdmin());
    await table();
    await user.type(screen.getByLabelText("Code"), "spring15");
    await user.type(screen.getByLabelText("Percent (1–90)"), "15");
    await user.type(screen.getByLabelText("Minimum order (EGP)"), "500");
    await user.type(screen.getByLabelText("Uses (empty: no limit)"), "100");
    await user.type(screen.getByLabelText("Ends on"), "2027-04-30");
    await user.click(screen.getByRole("button", { name: "Create coupon" }));
    expect(await screen.findByText("SPRING15 created.")).toBeInTheDocument();
    expect(coupon("SPRING15")).toMatchObject({ kind: "percent", value: 15, minSubtotal: 500, maxUses: 100, uses: 0, expiresAt: "2027-04-30T23:59:59.999Z" });
    const rows = within(await table()).getAllByRole("row");
    expect(rows[1]).toHaveTextContent("SPRING15");
    expect(rows[1]).toHaveTextContent("15% off on orders from 500 EGP");
    expect(rows[1]).toHaveTextContent("0 of 100");
    expect(rows[1]).toHaveTextContent("Ends 30 Apr 2027");
    expect(screen.getByLabelText("Code")).toHaveValue(""); // ready for the next one
  });

  it("[CPN-02] shows the API's message next to the field", async () => {
    const { user } = renderApp("/admin", asAdmin());
    await table();
    await user.type(screen.getByLabelText("Code"), "HALF95");
    await user.type(screen.getByLabelText("Percent (1–90)"), "95");
    await user.click(screen.getByRole("button", { name: "Create coupon" }));
    await waitFor(() => expect(screen.getByLabelText("Percent (1–90)")).toHaveAccessibleDescription("A percentage is 1 to 90, an amount at least 1 EGP, free delivery has no value"));
    await user.clear(screen.getByLabelText("Code"));
    await user.type(screen.getByLabelText("Code"), "WELCOME10");
    await user.clear(screen.getByLabelText("Percent (1–90)"));
    await user.type(screen.getByLabelText("Percent (1–90)"), "5");
    await user.click(screen.getByRole("button", { name: "Create coupon" }));
    await waitFor(() => expect(screen.getByLabelText("Code")).toHaveAccessibleDescription("Already used"));
    expect(db.coupons).toHaveLength(3);
  });

  it("hides the value for free delivery", async () => {
    const { user } = renderApp("/admin", asAdmin());
    await table();
    await user.selectOptions(screen.getByLabelText("Kind"), "Free delivery");
    expect(screen.queryByLabelText(/Percent|Amount/)).not.toBeInTheDocument();
    await user.type(screen.getByLabelText("Code"), "SHIPFREE");
    await user.click(screen.getByRole("button", { name: "Create coupon" }));
    await waitFor(() => expect(coupon("SHIPFREE")).toMatchObject({ kind: "freeship", value: 0 }));
  });

  it("[CPN-10] switches a coupon off and keeps its usage", async () => {
    coupon("WELCOME10")!.uses = 3;
    const { user } = renderApp("/admin", asAdmin());
    await table();
    expect(screen.getByTestId("uses-WELCOME10")).toHaveTextContent("3");
    await user.click(screen.getByRole("switch", { name: "WELCOME10 active" }));
    await waitFor(() => expect(coupon("WELCOME10")!.active).toBe(false));
    await waitFor(() => expect(screen.getByRole("switch", { name: "WELCOME10 active" })).not.toBeChecked());
    expect(screen.getByTestId("uses-WELCOME10")).toHaveTextContent("3");
  });

  it("[CPN-11] refuses to delete a used coupon, deletes an unused one", async () => {
    coupon("WELCOME10")!.uses = 3;
    const { user } = renderApp("/admin", asAdmin());
    await table();
    await user.click(screen.getByRole("button", { name: "Delete WELCOME10" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("WELCOME10 has been used in 3 order(s). Deactivate it instead.");
    await user.click(screen.getByRole("button", { name: "Delete FREESHIP" }));
    await waitFor(() => expect(screen.queryByRole("button", { name: "Delete FREESHIP" })).not.toBeInTheDocument());
    expect(coupon("FREESHIP")).toBeUndefined();
  });
});
