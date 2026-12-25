// /account (signed in only): who you are, your orders from the API, a new password, and signing out.
import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { toProblem, useChangePasswordMutation, useGetMyOrdersQuery } from "../../app/api.ts";
import { useAppDispatch, useAppSelector } from "../../app/hooks.ts";
import { ErrorAlert, Loading } from "../../components/Status.tsx";
import { formatEGP } from "../../lib/money.ts";
import { selectUser, signedOut } from "../auth/authSlice.ts";
import { statusLabel } from "../orders/status.ts";

const dateFormat = new Intl.DateTimeFormat("en-EG", { dateStyle: "medium" });

export function AccountPage() {
  const user = useAppSelector(selectUser)!; // RequireAuth renders this page only when signed in
  const dispatch = useAppDispatch();
  const { data: orders = [], isLoading, error, refetch } = useGetMyOrdersQuery();

  return (
    <>
      <title>Your account · ShopLite</title>
      <meta name="robots" content="noindex" />
      <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
        <div className="me-auto">
          <h1 className="h2 mb-1">Hello, {user.name.split(" ")[0]}</h1>
          <p className="text-body-secondary mb-0">{user.email}</p>
        </div>
        {user.role === "admin" && <Link className="btn btn-outline-secondary" to="/admin">Store admin</Link>}
        <button type="button" className="btn btn-outline-danger" onClick={() => dispatch(signedOut())}>Sign out</button>
      </div>

      <section aria-labelledby="orders-title" className="mb-5">
        <h2 id="orders-title" className="h4">Your orders</h2>
        {isLoading && <Loading label="Loading your orders…" />}
        {error && <ErrorAlert onRetry={refetch}>{toProblem(error).message}</ErrorAlert>}
        {!isLoading && !error && orders.length === 0 && (
          <p>No orders yet. Orders you place while signed in appear here. <Link to="/products">Browse products</Link></p>
        )}
        {orders.length > 0 && (
          <div className="table-responsive">
            <table className="table align-middle">
              <caption className="visually-hidden">Your orders, newest first</caption>
              <thead>
                <tr><th scope="col">Order</th><th scope="col">Placed</th><th scope="col">Items</th><th scope="col">Status</th><th scope="col" className="text-end">Total</th></tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <th scope="row"><Link to={`/orders/${o.id}`}>{o.id}</Link></th>
                    <td>{dateFormat.format(new Date(o.placedAt))}</td>
                    <td>{o.lines.reduce((n, l) => n + l.qty, 0)}</td>
                    <td>{statusLabel(o.status)}</td>
                    <td className="text-end">{formatEGP(o.summary.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <PasswordForm />
    </>
  );
}

function PasswordForm() {
  const [form, setForm] = useState({ current: "", next: "" });
  const [change, { isLoading, isSuccess, error, reset }] = useChangePasswordMutation();
  const problem = error ? toProblem(error) : null;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      await change(form).unwrap();
      setForm({ current: "", next: "" });
    } catch {
      // shown below
    }
  }
  const input = (name: "current" | "next", label: string, autoComplete: string) => (
    <div className="col-sm-6">
      <label htmlFor={`p-${name}`} className="form-label">{label}</label>
      <input
        id={`p-${name}`}
        type="password"
        autoComplete={autoComplete}
        className={`form-control${problem?.fields[name] ? " is-invalid" : ""}`}
        value={form[name]}
        onChange={(e) => { reset(); setForm((f) => ({ ...f, [name]: e.target.value })); }}
        aria-describedby={problem?.fields[name] ? `p-${name}-error` : undefined}
        required
        minLength={name === "next" ? 8 : undefined}
      />
      {problem?.fields[name] && <div id={`p-${name}-error`} className="invalid-feedback">{problem.fields[name]}</div>}
    </div>
  );
  return (
    <section aria-labelledby="password-title" style={{ maxWidth: "40rem" }}>
      <h2 id="password-title" className="h4">Change your password</h2>
      <div aria-live="polite">
        {isSuccess && <div className="alert alert-success">Your password is changed.</div>}
        {problem && Object.keys(problem.fields).length === 0 && <ErrorAlert>{problem.message}</ErrorAlert>}
      </div>
      <form className="row g-3" onSubmit={submit}>
        {input("current", "Current password", "current-password")}
        {input("next", "New password (8+ characters)", "new-password")}
        <div className="col-12">
          <button type="submit" className="btn btn-primary" disabled={isLoading}>Change password</button>
        </div>
      </form>
    </section>
  );
}
