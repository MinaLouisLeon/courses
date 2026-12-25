// Sign-in and registration checks the browser can make before asking the API (which checks again).
export type AuthField = "name" | "email" | "password";
export type AuthErrors = Partial<Record<AuthField, string>>;

/** The checks the browser can make before asking the API (which checks again). */
export function validateAuth(form: Record<AuthField, string>, register: boolean): AuthErrors {
  const errors: AuthErrors = {};
  if (register && form.name.trim().length < 2) errors.name = "Enter your name";
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = "Enter a valid email address";
  if (register ? form.password.length < 8 : form.password === "") errors.password = register ? "Use at least 8 characters" : "Enter your password";
  return errors;
}
