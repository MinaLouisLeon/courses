// Sign in and register (milestone 7): the API checks the password (argon2id) and answers with a JWT, which the store
// keeps (authSlice) and RTK Query sends with every request. Field errors come from the API, in the form's places.
import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { toProblem, useLoginMutation, useRegisterMutation } from "../app/api.ts";
import { useAppSelector } from "../app/hooks.ts";
import { ErrorAlert } from "../components/Status.tsx";
import { nextPath, selectUser } from "../features/auth/authSlice.ts";
import { validateAuth, type AuthErrors as Errors, type AuthField as Field } from "./authValidation.ts";

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const register = mode === "register";
  const title = register ? "Create an account" : "Sign in";
  const user = useAppSelector(selectUser);
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState<Record<Field, string>>({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState<string | null>(null);
  const [signIn, loginState] = useLoginMutation();
  const [create, registerState] = useRegisterMutation();
  const busy = loginState.isLoading || registerState.isLoading;
  const next = nextPath(location.search);

  // Already signed in (or just signed in): go where the visitor was heading
  if (user) return <Navigate to={next} replace />;

  const field = (name: Field) => ({
    id: `a-${name}`,
    name,
    value: form[name],
    onChange: (e: { target: { value: string } }) => setForm((f) => ({ ...f, [name]: e.target.value })),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `a-${name}-error` : name === "password" && register ? "a-password-hint" : undefined,
    className: `form-control${errors[name] ? " is-invalid" : ""}`,
  });
  const message = (name: Field) => errors[name] && <div id={`a-${name}-error`} className="invalid-feedback">{errors[name]}</div>;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setProblem(null);
    const found = validateAuth(form, register);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return document.getElementById(`a-${first}`)?.focus();
    try {
      const email = form.email.trim();
      if (register) await create({ name: form.name.trim(), email, password: form.password }).unwrap();
      else await signIn({ email, password: form.password }).unwrap();
      navigate(next, { replace: true });
    } catch (error) {
      const { message, fields } = toProblem(error as Parameters<typeof toProblem>[0]);
      setErrors(fields as Errors);
      setProblem(message);
      setForm((f) => ({ ...f, password: "" }));
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-sm-10 col-md-7 col-lg-5">
        <title>{`${title} · ShopLite`}</title>
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h1 className="h3 mb-3">{title}</h1>
            <div aria-live="polite">{problem && <ErrorAlert>{problem}</ErrorAlert>}</div>
            <form className="vstack gap-3" onSubmit={submit} noValidate>
              {register && (
                <div>
                  <label htmlFor="a-name" className="form-label">Full name</label>
                  <input {...field("name")} autoComplete="name" />
                  {message("name")}
                </div>
              )}
              <div>
                <label htmlFor="a-email" className="form-label">Email</label>
                <input {...field("email")} type="email" autoComplete="email" />
                {message("email")}
              </div>
              <div>
                <label htmlFor="a-password" className="form-label">Password</label>
                <input {...field("password")} type="password" autoComplete={register ? "new-password" : "current-password"} />
                {message("password")}
                {register && <div id="a-password-hint" className="form-text">At least 8 characters.</div>}
              </div>
              <button type="submit" className="btn btn-primary" disabled={busy}>
                {busy ? "Please wait…" : title}
              </button>
            </form>
            <p className="mt-3 mb-0 small">
              {register ? (
                <>Already have an account? <Link to={`/login${location.search}`}>Sign in</Link></>
              ) : (
                <>New to ShopLite? <Link to={`/register${location.search}`}>Create an account</Link></>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
