// Store admin → Coupons (capstone reference build, docs/requirements/coupons.md): create a coupon, see its usage,
// switch it on or off, delete it if it was never used. The API checks every rule again (requireRole("admin")).
import { useId, useState, type ChangeEvent, type FormEvent } from "react";
import { toProblem, useCreateCouponMutation, useDeleteCouponMutation, useGetCouponsQuery, useUpdateCouponMutation, type AdminCoupon, type CouponInput } from "../../app/api.ts";
import { ErrorAlert, Loading } from "../../components/Status.tsx";
import { describeCoupon } from "../../lib/checkout.ts";
import type { CouponKind } from "../../lib/types.ts";

export function CouponsAdmin() {
  const { data: coupons = [], isLoading, error, refetch } = useGetCouponsQuery();
  const [now] = useState(() => Date.now()); // read the clock once, not on every render, to mark ended coupons
  return (
    <section aria-labelledby="coupons-title" className="mb-5">
      <h2 id="coupons-title" className="h4">Coupons</h2>
      <NewCouponForm />
      {isLoading && <Loading label="Loading coupons…" />}
      {error && <ErrorAlert onRetry={refetch}>{toProblem(error).message}</ErrorAlert>}
      {coupons.length > 0 && (
        // position-relative keeps the visually hidden header inside the scrolling box, so the page doesn't scroll sideways
        <div className="table-responsive position-relative">
          <table className="table align-middle">
            <caption className="visually-hidden">Coupons, newest first, with how many orders used each</caption>
            <thead>
              <tr>
                <th scope="col">Code</th><th scope="col">Discount</th><th scope="col">Uses</th><th scope="col">Ends</th>
                <th scope="col">Active</th><th scope="col"><span className="visually-hidden">Delete</span></th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => <CouponRow key={c.code} coupon={c} now={now} />)}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function CouponRow({ coupon, now }: { coupon: AdminCoupon; now: number }) {
  const [update, updating] = useUpdateCouponMutation();
  const [remove, removing] = useDeleteCouponMutation();
  const error = updating.error ?? removing.error;
  const ended = coupon.expiresAt !== null && Date.parse(coupon.expiresAt) <= now;
  return (
    <tr className={coupon.active && !ended ? undefined : "text-body-secondary"}>
      <th scope="row">
        <code>{coupon.code}</code>
        {error && <div className="text-danger small fw-normal" role="alert">{toProblem(error).message}</div>}
      </th>
      <td>{describeCoupon(coupon)}</td>
      <td data-testid={`uses-${coupon.code}`}>{coupon.maxUses === null ? coupon.uses : `${coupon.uses} of ${coupon.maxUses}`}</td>
      <td>{coupon.expiresAt === null ? "No end date" : `${ended ? "Ended" : "Ends"} ${day(coupon.expiresAt)}`}</td>
      <td>
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            id={`active-${coupon.code}`}
            checked={coupon.active}
            disabled={updating.isLoading}
            onChange={(e) => void update({ code: coupon.code, changes: { active: e.target.checked } })}
          />
          <label className="form-check-label visually-hidden" htmlFor={`active-${coupon.code}`}>{`${coupon.code} active`}</label>
        </div>
      </td>
      <td>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          disabled={removing.isLoading}
          onClick={() => void remove(coupon.code)}
          aria-label={`Delete ${coupon.code}`}
          title={coupon.uses > 0 ? "Used coupons can't be deleted: switch it off instead" : undefined}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

interface Draft {
  code: string;
  kind: CouponKind;
  value: string;
  minSubtotal: string;
  maxUses: string;
  expiresAt: string;
}
const emptyDraft: Draft = { code: "", kind: "percent", value: "", minSubtotal: "", maxUses: "", expiresAt: "" };

/** Empty number fields mean "none" (no minimum, no limit). */
function toCouponInput(d: Draft): CouponInput {
  return {
    code: d.code.trim().toUpperCase(),
    kind: d.kind,
    value: d.kind === "freeship" ? 0 : Number(d.value),
    minSubtotal: d.minSubtotal === "" ? 0 : Number(d.minSubtotal),
    active: true,
    expiresAt: d.expiresAt === "" ? null : d.expiresAt,
    maxUses: d.maxUses === "" ? null : Number(d.maxUses),
  };
}

function NewCouponForm() {
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [create, { isLoading, error, reset }] = useCreateCouponMutation();
  const [created, setCreated] = useState("");
  const id = useId();
  const problem = error ? toProblem(error) : null;
  const fieldError = (name: keyof Draft) => problem?.fields[name];

  const change = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setDraft((d) => ({ ...d, [e.target.name]: e.target.value }));
    setCreated("");
    if (error) reset();
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      const coupon = await create(toCouponInput(draft)).unwrap();
      setDraft(emptyDraft);
      setCreated(`${coupon.code} created.`);
    } catch {
      // the fields show the API's messages
    }
  }

  const field = (name: keyof Draft, label: string, props: Record<string, unknown> = {}) => (
    <div className="col-6 col-md-4 col-xl-2">
      <label htmlFor={`${id}-${name}`} className="form-label small mb-1">{label}</label>
      <input
        id={`${id}-${name}`}
        name={name}
        className={`form-control form-control-sm${fieldError(name) ? " is-invalid" : ""}`}
        value={draft[name]}
        onChange={change}
        aria-invalid={fieldError(name) ? true : undefined}
        aria-describedby={fieldError(name) ? `${id}-${name}-error` : undefined}
        {...props}
      />
      {fieldError(name) && <div id={`${id}-${name}-error`} className="invalid-feedback">{fieldError(name)}</div>}
    </div>
  );

  return (
    <form onSubmit={submit} className="card card-body mb-3" aria-labelledby={`${id}-title`} noValidate>
      <h3 id={`${id}-title`} className="h6">New coupon</h3>
      {problem && Object.keys(problem.fields).length === 0 && <div className="alert alert-danger py-2" role="alert">{problem.message}</div>}
      <div className="row g-2 align-items-start">
        {field("code", "Code", { autoComplete: "off", required: true, style: { textTransform: "uppercase" } })}
        <div className="col-6 col-md-4 col-xl-2">
          <label htmlFor={`${id}-kind`} className="form-label small mb-1">Kind</label>
          <select id={`${id}-kind`} name="kind" className="form-select form-select-sm" value={draft.kind} onChange={change}>
            <option value="percent">Percent off</option>
            <option value="fixed">Amount off (EGP)</option>
            <option value="freeship">Free delivery</option>
          </select>
        </div>
        {draft.kind !== "freeship" && field("value", draft.kind === "percent" ? "Percent (1–90)" : "Amount (EGP)", { type: "number", min: 1, step: 1, inputMode: "numeric" })}
        {field("minSubtotal", "Minimum order (EGP)", { type: "number", min: 0, step: 1, inputMode: "numeric" })}
        {field("maxUses", "Uses (empty: no limit)", { type: "number", min: 1, step: 1, inputMode: "numeric" })}
        {field("expiresAt", "Ends on", { type: "date" })}
      </div>
      <div className="d-flex align-items-center gap-3 mt-3">
        <button type="submit" className="btn btn-primary btn-sm" disabled={isLoading || draft.code.trim() === ""}>
          {isLoading ? "Creating…" : "Create coupon"}
        </button>
        <span role="status" className="small text-success">{created}</span>
      </div>
    </form>
  );
}
