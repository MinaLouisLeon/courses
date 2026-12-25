// The returns use case as a service: it finds the order, checks the request, saves it and emails the customer.
// Its collaborators are passed in (dependency injection), so tests can replace each with a test double.
import { checkReturn, refundFor } from "./returns.ts";
import { cairoDate } from "./dates.ts";
import type { Order, Refund, ReturnProblem, ReturnRequest } from "./types.ts";

export interface OrderStore {
  find(id: string): Promise<Order | null>;
}
export interface ReturnStore {
  save(record: { orderId: string; request: ReturnRequest; refund: Refund; createdAt: string }): Promise<string>;
}
export interface Mailer {
  send(message: { to: string; subject: string; text: string }): Promise<void>;
}
export interface Clock {
  now(): Date;
}

export interface ReturnsDeps {
  orders: OrderStore;
  returns: ReturnStore;
  mailer: Mailer;
  clock: Clock;
}

export type RequestResult =
  | { status: "accepted"; returnId: string; refund: Refund; emailSent: boolean }
  | { status: "rejected"; problems: ReturnProblem[] }
  | { status: "not-found" };

export async function requestReturn(deps: ReturnsDeps, orderId: string, email: string, request: ReturnRequest): Promise<RequestResult> {
  const order = await deps.orders.find(orderId);
  if (!order) return { status: "not-found" };

  const now = deps.clock.now();
  const check = checkReturn(order, request, now);
  if (!check.ok) return { status: "rejected", problems: check.problems };

  const refund = refundFor(order, request, cairoDate(now));
  const returnId = await deps.returns.save({ orderId, request, refund, createdAt: now.toISOString() });
  // UC-1 exception 7a: the return stands even if the email fails; emailSent tells the caller to retry it later
  let emailSent = true;
  try {
    await deps.mailer.send({
      to: email,
      subject: `Return ${returnId} for order ${orderId}`,
      text: `We'll refund ${refund.total} EGP to your ${refund.method} by ${refund.by}.`,
    });
  } catch {
    emailSent = false;
  }
  return { status: "accepted", returnId, refund, emailSent };
}
