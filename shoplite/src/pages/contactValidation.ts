// The contact form's rules (the API checks name, email and message again).
import type { ContactMessage } from "../app/api.ts";

export type MessageErrors = Partial<Record<keyof ContactMessage, string>>;

export function validateMessage(m: ContactMessage): MessageErrors {
  const errors: MessageErrors = {};
  if (m.name.trim() === "") errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(m.email.trim())) errors.email = "Enter a valid email address.";
  if (m.order.trim() !== "" && !/^SL-\d{4,}$/i.test(m.order.trim())) errors.order = "Order numbers look like SL-1001.";
  if (m.message.trim().length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}
